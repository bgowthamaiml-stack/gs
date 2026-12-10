const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const dataController = require('../controllers/dataController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { verifyConnection } = require('../config/database');

// Health check
router.get('/health', async (req, res) => {
  const dbOk = await verifyConnection();
  res.status(dbOk ? 200 : 503).json({
    status: dbOk ? 'ok' : 'degraded',
    database: dbOk ? 'connected' : 'disconnected',
  });
});

// Auth routes
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);
router.post('/auth/admin-login', authController.login);
router.get('/auth/profile', authenticateToken, authController.profile);

// Services
router.get('/services', dataController.getServices);
router.post('/services', authenticateToken, authorizeRoles('admin'), dataController.createService);

// Bookings / Applications
router.get('/applications', dataController.getBookings);
router.post('/applications', dataController.createBooking);
router.put('/applications/:id/status', dataController.updateBookingStatus);

// Complaints
router.get('/complaints', dataController.getComplaints);
router.post('/complaints', dataController.createComplaint);

// Dashboard stats
router.get('/dashboard/stats', dataController.getDashboardStats);

module.exports = router;
