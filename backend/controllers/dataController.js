const { pool } = require('../config/database');

exports.getServices = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM services ORDER BY id ASC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createService = async (req, res) => {
  const { categoryId, name, nameTe, basePrice, estimatedDuration } = req.body;
  if (!categoryId || !name || basePrice === undefined) {
    return res.status(400).json({ error: 'categoryId, name, and basePrice are required' });
  }
  try {
    const [result] = await pool.query(
      'INSERT INTO services (category_id, name, name_te, base_price, estimated_duration, is_new) VALUES (?, ?, ?, ?, ?, TRUE)',
      [categoryId, name, nameTe || name, basePrice, estimatedDuration || '1 hr']
    );
    res.status(201).json({ id: result.insertId, categoryId, name, nameTe, basePrice, estimatedDuration });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getBookings = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM bookings ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createBooking = async (req, res) => {
  const {
    id, customerName, serviceId, serviceName, villageId, address,
    routeStatus, accessibilityNote, scheduledDate, scheduledSlot, totalAmount, paymentMethod,
  } = req.body;
  try {
    await pool.query(
      `INSERT INTO bookings
       (id, customer_name, service_id, service_name, village_id, address, route_status, accessibility_note, scheduled_date, scheduled_slot, total_amount, payment_method)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, customerName, serviceId || null, serviceName, villageId, address, routeStatus || 'Accessible', accessibilityNote || null, scheduledDate, scheduledSlot, totalAmount, paymentMethod]
    );
    res.status(201).json({ id, status: 'Searching' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateBookingStatus = async (req, res) => {
  try {
    await pool.query('UPDATE bookings SET status = ? WHERE id = ?', [req.body.status, req.params.id]);
    res.json({ id: req.params.id, status: req.body.status });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getComplaints = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM complaints ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createComplaint = async (req, res) => {
  const { ticketNumber, bookingId, customerName, issueType, description } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO complaints (ticket_number, booking_id, customer_name, issue_type, description) VALUES (?, ?, ?, ?, ?)',
      [ticketNumber, bookingId || null, customerName, issueType, description]
    );
    res.status(201).json({ id: result.insertId, ticketNumber, status: 'Open' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    const [[{ totalBookings }]] = await pool.query('SELECT COUNT(*) AS totalBookings FROM bookings');
    const [[{ totalServices }]] = await pool.query('SELECT COUNT(*) AS totalServices FROM services');
    const [[{ totalUsers }]] = await pool.query('SELECT COUNT(*) AS totalUsers FROM users');
    res.json({ totalBookings, totalServices, totalUsers });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
