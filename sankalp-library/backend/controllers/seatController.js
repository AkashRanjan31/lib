const Seat = require('../models/Seat');
const User = require('../models/User');

const getSeats = async (req, res) => {
  try {
    const seats = await Seat.find().populate('bookedBy', 'name');
    res.json(seats);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const bookSeat = async (req, res) => {
  try {
    const { id } = req.params;
    const seat = await Seat.findById(id);

    if (!seat) {
      return res.status(404).json({ message: 'Seat not found' });
    }

    if (seat.isBooked) {
      return res.status(400).json({ message: 'Seat already booked' });
    }

    seat.isBooked = true;
    seat.bookedBy = req.user.userId;
    seat.bookingDate = new Date();
    await seat.save();

    // Update user's seat number
    await User.findByIdAndUpdate(req.user.userId, { seatNumber: seat.seatNumber });

    res.json(seat);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const releaseSeat = async (req, res) => {
  try {
    const { id } = req.params;
    const seat = await Seat.findById(id);

    if (!seat) {
      return res.status(404).json({ message: 'Seat not found' });
    }

    if (!seat.isBooked || seat.bookedBy.toString() !== req.user.userId) {
      return res.status(400).json({ message: 'Seat not booked by you' });
    }

    seat.isBooked = false;
    seat.bookedBy = null;
    seat.bookingDate = null;
    await seat.save();

    // Remove seat number from user
    await User.findByIdAndUpdate(req.user.userId, { seatNumber: null });

    res.json(seat);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getSeats, bookSeat, releaseSeat };
