const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getAllOrders,
  updateOrderStatus,
  addTrackingInfo,
  createProduct,
  updateProduct,
  deleteProduct,
  getAllCustomers,
  toggleUserStatus
} = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');
const { uploadMultiple, handleUploadError } = require('../middleware/upload');

// All admin routes require authentication and admin role
router.use(protect);
router.use(adminOnly);

// Dashboard
router.get('/dashboard/stats', getDashboardStats);

// Order management
router.get('/orders', getAllOrders);
router.put('/orders/:id/status', updateOrderStatus);
router.put('/orders/:id/tracking', addTrackingInfo);

// Product management
router.post('/products', uploadMultiple, handleUploadError, createProduct);
router.put('/products/:id', uploadMultiple, handleUploadError, updateProduct);
router.delete('/products/:id', deleteProduct);

// Customer management
router.get('/customers', getAllCustomers);
router.put('/customers/:id/toggle-status', toggleUserStatus);

module.exports = router;