const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
app.use(cors({ origin: ['http://127.0.0.1:5173', 'http://localhost:5173'] }));
app.use(express.json());

const hasDbConfig = Boolean(process.env.DATABASE_URL);
const pool = hasDbConfig
  ? new Pool({ connectionString: process.env.DATABASE_URL })
  : null;

app.get('/api/health', async (req, res) => {
  if (!pool) {
    return res.json({
      status: 'ok',
      database: 'not_configured',
      message: 'Set DATABASE_URL in server/.env to connect PostgreSQL.',
    });
  }
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch (err) {
    res.status(500).json({ status: 'error', database: 'disconnected', error: err.message });
  }
});

app.get('/api/services', async (req, res) => {
  if (!pool) {
    return res.status(503).json({ error: 'DATABASE_URL not configured in server/.env' });
  }
  try {
    const result = await pool.query('SELECT * FROM services ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/bookings', async (req, res) => {
  if (!pool) {
    return res.status(503).json({ error: 'DATABASE_URL not configured in server/.env' });
  }
  const {
    id,
    customerName,
    serviceId,
    villageId,
    address,
    routeStatus,
    accessibilityNote,
    scheduledDate,
    scheduledSlot,
    totalAmount,
    paymentMethod,
  } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO bookings
       (id, customer_name, service_id, village_id, address, route_status, accessibility_note, scheduled_date, scheduled_slot, total_amount, payment_method)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING *`,
      [
        id,
        customerName,
        serviceId,
        villageId,
        address,
        routeStatus,
        accessibilityNote,
        scheduledDate,
        scheduledSlot,
        totalAmount,
        paymentMethod,
      ]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/bookings/:id/status', async (req, res) => {
  if (!pool) {
    return res.status(503).json({ error: 'DATABASE_URL not configured in server/.env' });
  }
  try {
    const result = await pool.query(
      'UPDATE bookings SET status = $1 WHERE id = $2 RETURNING *',
      [req.body.status, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, '127.0.0.1', () => {
  console.log(`GramSeva SQL API running on http://127.0.0.1:${PORT}`);
});
