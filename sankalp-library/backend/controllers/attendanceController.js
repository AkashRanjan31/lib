const Attendance = require('../models/Attendance');

const getAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find({ user: req.user.userId }).sort({ date: -1 });
    res.json(attendance);
  } catch (error) {
    console.error('Error fetching attendance:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const markAttendance = async (req, res) => {
  try {
    const { date, status } = req.body;
    const attendanceDate = new Date(date);

    // Check if attendance already marked for this date
    const existingAttendance = await Attendance.findOne({
      user: req.user.userId,
      date: attendanceDate
    });

    if (existingAttendance) {
      return res.status(400).json({ message: 'Attendance already marked for this date' });
    }

    const attendance = new Attendance({
      user: req.user.userId,
      date: attendanceDate,
      status
    });

    await attendance.save();
    res.status(201).json(attendance);
  } catch (error) {
    console.error('Error marking attendance:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getAttendance, markAttendance };
