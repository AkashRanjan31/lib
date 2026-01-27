const express = require('express');
const { getPayments, createPayment, updatePaymentStatus } = require('../controllers/paymentController');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/payments
// @desc    Get user payments
// @access  Private
router.get('/', auth, getPayments);

// @route   POST /api/payments
// @desc    Create a new payment
// @access  Private
router.post('/', auth, createPayment);

// @route   PUT /api/payments/:id
// @desc    Update payment status
// @access  Private
router.put('/:id', auth, updatePaymentStatus);

module.exports = router;
