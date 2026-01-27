const express = require('express');
const { getAttendance, markAttendance } = require('../controllers/attendanceController');
const auth  = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/attendance
// @desc    Get user's attendance records
// @access  Private
router.get('/', auth, getAttendance);

// @route   POST /api/attendance
// @desc    Mark attendance for today
// @access  Private
router.post('/', auth, markAttendance);

module.exports = router;
