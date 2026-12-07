import express from 'express';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import path from 'path';
import { fileURLToPath } from 'url';
import { authRouter } from './server/routes/auth';
import { usersRouter } from './server/routes/users';
import { propertiesRouter } from './server/routes/properties';
import { messRouter } from './server/routes/mess';
import { bookingsRouter } from './server/routes/bookings';
import { reviewsRouter } from './server/routes/reviews';
import { chatRouter } from './server/routes/chat';
import { adminRouter } from './server/routes/admin';
import { reportsRouter } from './server/routes/reports';
import { maintenanceRouter } from './server/routes/maintenance';
import { expensesRouter } from './server/routes/expenses';
import { safetyRouter } from './server/routes/safety';
import { geocodeRouter } from './server/routes/geocode';
import { databaseRouter } from './server/routes/database';
import { setupSocketIO } from './server/socket';
import { db } from './server/db';
import { connectMongo, seedMongoIfEmpty } from './server/mongodb';

import { securityHeadersMiddleware } from './server/middleware/securityHeaders';
import { apiRateLimiter, authRateLimiter, sensitiveActionLimiter } from './server/middleware/rateLimiter';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  const server = http.createServer(app);

  const io = new SocketIOServer(server, {
    cors: {
      origin: process.env.NODE_ENV === 'production'
        ? (process.env.APP_URL ? [process.env.APP_URL] : false)
        : '*',
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    },
  });

  const socketHandlers = setupSocketIO(io);

  // Attach socket notifier to app locals for route handlers if needed
  app.locals.socketHandlers = socketHandlers;

  // Apply security headers
  app.use(securityHeadersMiddleware);

  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // General API rate limiter
  app.use('/api', apiRateLimiter);

  // Explicitly serve static assets from public/ folder
  const publicDir = path.resolve(__dirname, 'public');
  app.use(express.static(publicDir));

  // Logo upload endpoint
  app.post('/api/upload-logo', sensitiveActionLimiter, async (req, res) => {
    try {
      const { dataUrl, filename } = req.body;
      if (!dataUrl) {
        res.status(400).json({ error: 'dataUrl is required' });
        return;
      }
      const matches = dataUrl.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
      if (!matches || matches.length !== 3) {
        res.status(400).json({ error: 'Invalid data URL format' });
        return;
      }
      const buffer = Buffer.from(matches[2], 'base64');
      const ext = filename ? path.extname(filename) : '.png';
      const destFile = path.resolve(publicDir, `logo${ext}`);
      const fs = await import('fs/promises');
      await fs.writeFile(destFile, buffer);
      res.json({ success: true, url: `/logo${ext}` });
    } catch (err: any) {
      console.error('Logo upload error:', err);
      res.status(500).json({ error: 'Failed to save logo' });
    }
  });

  // API Routes
  app.use('/api/auth', authRateLimiter, authRouter);
  app.use('/api/users', usersRouter);
  app.use('/api/properties', propertiesRouter);
  app.use('/api/mess', messRouter);
  app.use('/api/bookings', bookingsRouter);
  app.use('/api/reviews', reviewsRouter);
  app.use('/api/chat', chatRouter);
  app.use('/api/admin', adminRouter);
  app.use('/api/reports', reportsRouter);
  app.use('/api/maintenance', maintenanceRouter);
  app.use('/api/expenses', expensesRouter);
  app.use('/api/safety', safetyRouter);
  app.use('/api/geocode', geocodeRouter);
  app.use('/api/db', databaseRouter);

  // Health endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Attempt MongoDB connection if configured in environment
  if (process.env.MONGODB_URI) {
    connectMongo()
      .then(async (res) => {
        if (res.success) {
          try {
            const seeded = await seedMongoIfEmpty(db.getRawData());
            if (!seeded) {
              await db.syncFromMongo();
            }
          } catch (e: any) {
            console.warn('[MongoDB] Initialization sync warning:', e.message);
          }
        } else {
          console.log(`[Database] MongoDB not reachable (${res.message}). Running smoothly in Local Persistent Store mode.`);
        }
      })
      .catch((err) => {
        console.log(`[Database] MongoDB connection bypassed (${err.message}). Running smoothly in Local Persistent Store mode.`);
      });
  } else {
    console.log('[Database] Running in Local Persistent Store mode. To enable live MongoDB, set MONGODB_URI in your environment.');
  }

  // Reset demo database
  app.post('/api/reset-demo', (_req, res) => {
    db.resetToDefault();
    res.json({ message: 'Demo database reset to initial seeds' });
  });

  const isProduction = process.env.NODE_ENV === 'production';
  const port = Number(process.env.PORT) || 3000;

  if (isProduction) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  } else {
    // Vite middleware in dev
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        host: '0.0.0.0',
        port: 3000,
        hmr: process.env.DISABLE_HMR !== 'true',
        watch: process.env.DISABLE_HMR === 'true' ? null : {},
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  server.listen(port, '0.0.0.0', () => {
    console.log(`StayNest full-stack server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
