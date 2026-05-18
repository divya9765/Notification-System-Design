import express from 'express';
import cors from 'cors';
import orderRoutes from '../routes/orderRoutes.js';
import notificationRoutes from '../routes/notificationRoutes.js';

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use('/api/orders', orderRoutes);
app.use('/api/notifications', notificationRoutes);

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from backend' });
});

app.post('/api/echo', (req, res) => {
  res.json({ data: req.body });
});

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});
