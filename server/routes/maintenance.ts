import { Router, Response } from 'express';
import { db } from '../db';
import { AuthenticatedRequest, authMiddleware } from '../middleware/auth';
import { MaintenanceTicket } from '../types';

export const maintenanceRouter = Router();

const VALID_CATEGORIES = new Set(['plumbing', 'electrical', 'wifi', 'appliance', 'cleaning', 'carpentry', 'other']);
const VALID_PRIORITIES = new Set(['low', 'medium', 'high', 'emergency']);
const VALID_STATUSES = new Set(['pending', 'in_progress', 'resolved', 'cancelled']);

// GET /api/maintenance - Get maintenance tickets for current user or properties
maintenanceRouter.get('/', authMiddleware, (req: AuthenticatedRequest, res: Response): void => {
  if (!req.user) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }

  const allTickets = db.getMaintenanceTickets();

  if (req.user.role === 'student') {
    // Return tickets submitted by this student
    const studentTickets = allTickets.filter(t => t.studentId === req.user!.id);
    res.json(studentTickets);
  } else if (req.user.role === 'owner') {
    // Return tickets for properties owned by this owner
    const myProperties = db.getProperties().filter(p => p.ownerId === req.user!.id);
    const myPropIds = new Set(myProperties.map(p => p.id));
    const ownerTickets = allTickets.filter(t => t.propertyId && myPropIds.has(t.propertyId));
    res.json(ownerTickets);
  } else {
    // Admin sees all
    res.json(allTickets);
  }
});

// POST /api/maintenance - Create new ticket
maintenanceRouter.post('/', authMiddleware, (req: AuthenticatedRequest, res: Response): void => {
  if (!req.user) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }

  const { propertyId, title, description, category, priority, roomNo } = req.body;

  if (!title || !description) {
    res.status(400).json({ error: 'Title and description are required.' });
    return;
  }

  const cleanTitle = String(title).trim().slice(0, 100);
  const cleanDesc = String(description).trim().slice(0, 1000);

  const cat = VALID_CATEGORIES.has(category) ? category : 'other';
  const prio = VALID_PRIORITIES.has(priority) ? priority : 'medium';

  const newTicket: MaintenanceTicket = {
    id: `maint_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    propertyId: propertyId ? String(propertyId) : undefined,
    studentId: req.user.id,
    studentName: req.user.name,
    roomNo: roomNo ? String(roomNo).slice(0, 30) : 'Flat/Room',
    category: cat,
    priority: prio,
    title: cleanTitle,
    description: cleanDesc,
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const created = db.createMaintenanceTicket(newTicket);
  res.status(201).json({
    message: 'Maintenance ticket created successfully.',
    ticket: created,
  });
});

// PATCH /api/maintenance/:id/status - Update ticket status, technician, or notes
maintenanceRouter.patch('/:id/status', authMiddleware, (req: AuthenticatedRequest, res: Response): void => {
  if (!req.user) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }

  const ticket = db.getMaintenanceTicketById(req.params.id);
  if (!ticket) {
    res.status(404).json({ error: 'Ticket not found' });
    return;
  }

  // Authorization check (BOLA / IDOR protection)
  const property = ticket.propertyId ? db.getPropertyById(ticket.propertyId) : null;
  const isOwner = property ? property.ownerId === req.user.id : false;
  const isCreator = ticket.studentId === req.user.id;
  const isAdmin = req.user.role === 'admin';

  if (!isOwner && !isCreator && !isAdmin) {
    res.status(403).json({ error: 'Permission denied. You cannot modify another user\'s maintenance ticket.' });
    return;
  }

  const { status, assignedTechnician, resolutionNotes } = req.body;

  if (status && !VALID_STATUSES.has(status)) {
    res.status(400).json({ error: `Invalid status. Must be one of: ${Array.from(VALID_STATUSES).join(', ')}` });
    return;
  }

  const updated = db.updateMaintenanceTicket(ticket.id, {
    ...(status && { status }),
    ...(assignedTechnician !== undefined && { assignedTechnician: String(assignedTechnician).slice(0, 80) }),
    ...(resolutionNotes !== undefined && { resolutionNotes: String(resolutionNotes).slice(0, 1000) }),
  });

  res.json({
    message: 'Ticket updated successfully',
    ticket: updated,
  });
});
