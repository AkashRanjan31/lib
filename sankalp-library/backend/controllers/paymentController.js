const Payment = require('../models/Payment');

const getPayments = async (req, res) => {
  try {
    const payments = await Payment.find({ user: req.user.userId }).sort({ dueDate: -1 });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const createPayment = async (req, res) => {
  try {
    const { amount, dueDate, month, year } = req.body;
    const payment = new Payment({
      user: req.user.userId,
      amount,
      dueDate,
      month,
      year
    });
    await payment.save();
    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const updatePaymentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, paymentDate } = req.body;
    const payment = await Payment.findByIdAndUpdate(
      id,
      { status, paymentDate },
      { new: true }
    );
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }
    res.json(payment);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getPayments, createPayment, updatePaymentStatus };
