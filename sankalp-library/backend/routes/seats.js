const express = require('express');
const { getSeats, bookSeat, releaseSeat } = require('../controllers/seatController');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/seats
// @desc    Get all seats
// @access  Private
router.get('/', auth, getSeats);

// @route   POST /api/seats/:id/book
// @desc    Book a seat
// @access  Private
router.post('/:id/book', auth, bookSeat);

// @route   POST /api/seats/:id/release
// @desc    Release a seat
// @access  Private
router.post('/:id/release', auth, releaseSeat);

module.exports = router;
