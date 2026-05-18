import express from 'express';
import Notification from '../models/Notification.js';

const router = express.Router();

// Get all notifications
router.get('/', (req, res) => {
  res.json(Notification.getAll());
});

// Get single notification
router.get('/:id', (req, res) => {
  const notification = Notification.getById(req.params.id);
  if (!notification) {
    return res.status(404).json({ error: 'Notification not found' });
  }
  res.json(notification);
});

// Create notification
router.post('/', (req, res) => {
  try {
    const notification = Notification.create(req.body);
    res.status(201).json(notification);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Mark as read
router.put('/:id/read', (req, res) => {
  const notification = Notification.markAsRead(req.params.id);
  if (!notification) {
    return res.status(404).json({ error: 'Notification not found' });
  }
  res.json(notification);
});

// Delete notification
router.delete('/:id', (req, res) => {
  const deleted = Notification.delete(req.params.id);
  if (!deleted) {
    return res.status(404).json({ error: 'Notification not found' });
  }
  res.status(204).send();
});

// Clear all
router.delete('/', (req, res) => {
  Notification.clearAll();
  res.status(204).send();
});

export default router;
