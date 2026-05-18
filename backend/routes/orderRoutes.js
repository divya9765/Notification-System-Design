import express from 'express';
import Order from '../models/Order.js';

const router = express.Router();

router.get('/', (req, res) => {
  res.json(Order.getAll());
});

router.get('/:id', (req, res) => {
  const order = Order.getById(req.params.id);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  res.json(order);
});

router.post('/', (req, res) => {
  try {
    const order = Order.create(req.body);
    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/:id', (req, res) => {
  try {
    const order = Order.updateById(req.params.id, req.body);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete('/:id', (req, res) => {
  const deleted = Order.deleteById(req.params.id);
  if (!deleted) {
    return res.status(404).json({ error: 'Order not found' });
  }
  res.status(204).send();
});

export default router;
