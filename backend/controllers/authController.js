const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { pool } = require('../config/database');

exports.register = async (req, res) => {
  const { name, phone, email, password, role = 'customer', villageId = 'v1' } = req.body;
  if (!name || !phone || !password) {
    return res.status(400).json({ error: 'Name, phone, and password are required' });
  }
  try {
    const passwordHash = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      'INSERT INTO users (name, phone, email, password_hash, role, village_id) VALUES (?, ?, ?, ?, ?, ?)',
      [name, phone, email || null, passwordHash, role, villageId]
    );
    const token = jwt.sign(
      { id: result.insertId, role, name, phone },
      process.env.JWT_SECRET || 'gramseva_dev_secret',
      { expiresIn: '7d' }
    );
    res.status(201).json({ token, user: { id: result.insertId, name, phone, role, villageId } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  const { phone, password } = req.body;
  if (!phone || !password) {
    return res.status(400).json({ error: 'Phone and password are required' });
  }
  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE phone = ?', [phone]);
    const user = rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign(
      { id: user.id, role: user.role, name: user.name, phone: user.phone },
      process.env.JWT_SECRET || 'gramseva_dev_secret',
      { expiresIn: '7d' }
    );
    res.json({
      token,
      user: { id: user.id, name: user.name, phone: user.phone, role: user.role, villageId: user.village_id },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.profile = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, name, phone, email, role, village_id, is_verified, created_at FROM users WHERE id = ?',
      [req.user.id]
    );
    if (!rows[0]) return res.status(404).json({ error: 'User not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
