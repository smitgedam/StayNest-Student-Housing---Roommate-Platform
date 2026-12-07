import { Router, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../db';
import { User, UserRole } from '../types';
import { JWT_SECRET, authMiddleware, AuthenticatedRequest } from '../middleware/auth';

export const authRouter = Router();

function sanitizeUser(user: User) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { passwordHash, ...safe } = user;
  return safe;
}

// Current user profile
authRouter.get('/me', authMiddleware, (req: AuthenticatedRequest, res: Response): void => {
  if (!req.user) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }
  res.json({ user: sanitizeUser(req.user) });
});

// Register
authRouter.post('/register', (req, res: Response): void => {
  const { name, email, password, role, college, phone } = req.body;

  if (!name || !email || !password || !role || !phone || !String(phone).trim()) {
    res.status(400).json({ error: 'Name, email, password, role, and phone number are all mandatory.' });
    return;
  }

  const cleanEmail = String(email).trim().toLowerCase();
  if (!cleanEmail.includes('@')) {
    res.status(400).json({ error: 'Please provide a valid email address.' });
    return;
  }

  const validRoles: UserRole[] = ['student', 'owner', 'mess_provider', 'admin'];
  if (!validRoles.includes(role)) {
    res.status(400).json({ error: 'Invalid role' });
    return;
  }

  if (role === 'admin') {
    res.status(403).json({ error: 'Admin accounts cannot be registered via public registration.' });
    return;
  }

  const existing = db.getUserByEmail(cleanEmail);
  if (existing) {
    res.status(409).json({ error: 'An account with this email already exists.' });
    return;
  }

  const passwordHash = bcrypt.hashSync(String(password), 10);
  const now = new Date().toISOString();

  // Owners start as unverified until approved or verified
  const isVerified = role === 'student';

  const newUser: User = {
    id: `usr_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    name: String(name).trim(),
    email: cleanEmail,
    passwordHash,
    role,
    isVerified,
    verificationStatus: role === 'owner' ? 'none' : 'approved',
    college: college ? String(college).trim() : '',
    phone: String(phone).trim(),
    roommatePrefs: role === 'student' ? {
      sleepSchedule: 'flexible',
      diet: 'both',
      smoking: 'no',
      studyHabits: 'moderate',
      lookingForRoommate: true,
    } : undefined,
    ratingAvg: 0,
    ratingCount: 0,
    createdAt: now,
    updatedAt: now,
  };

  db.createUser(newUser);

  const token = jwt.sign(
    { id: newUser.id, email: newUser.email, role: newUser.role },
    JWT_SECRET,
    { algorithm: 'HS256', expiresIn: '7d' }
  );

  res.status(201).json({
    message: 'Registration successful',
    token,
    user: sanitizeUser(newUser),
  });
});

// Login
authRouter.post('/login', (req, res: Response): void => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({ error: 'Email and password are required.' });
    return;
  }

  const cleanEmail = String(email).trim().toLowerCase();
  const user = db.getUserByEmail(cleanEmail);

  if (!user) {
    res.status(401).json({ error: 'Invalid email or password.' });
    return;
  }

  const isValid = bcrypt.compareSync(String(password), user.passwordHash);
  if (!isValid) {
    res.status(401).json({ error: 'Invalid email or password.' });
    return;
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { algorithm: 'HS256', expiresIn: '7d' }
  );

  res.json({
    message: 'Login successful',
    token,
    user: sanitizeUser(user),
  });
});

// Demo accounts for instant role-switching
authRouter.get('/demo-accounts', (_req, res: Response): void => {
  const accounts = [
    {
      role: 'student',
      title: 'Student (Rahul)',
      email: 'rahul@college.edu',
      password: 'password123',
      description: 'Browsing PGs, looking for roommates, has bookings',
    },
    {
      role: 'owner',
      title: 'Verified Owner (Vikram)',
      email: 'vikram@staynest.com',
      password: 'password123',
      description: 'Owns Sunrise PG & Green Nest 2BHK, manages bookings',
    },
    {
      role: 'owner',
      title: 'Unverified Owner (Suresh)',
      email: 'suresh@staynest.com',
      password: 'password123',
      description: 'Pending verification document in admin queue',
    },
    {
      role: 'mess_provider',
      title: 'Mess Provider (Annapurna)',
      email: 'annapurna@staynest.com',
      password: 'password123',
      description: 'Runs daily tiffin delivery service & meal plans',
    },
    {
      role: 'admin',
      title: 'Admin Moderator',
      email: 'admin@staynest.com',
      password: 'password123',
      description: 'Approves owner verifications and moderates reports',
    },
  ];
  res.json(accounts);
});
