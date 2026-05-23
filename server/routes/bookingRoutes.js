import express from 'express';
import Booking from '../models/bookingModel.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// @desc    Create a new booking request
// @route   POST /api/bookings
// @access  Public
router.post('/', async (req, res) => {
  const { property, name, email, phone, bookingDate, message } = req.body;
  const booking = new Booking({ property, name, email, phone, bookingDate, message });
  const createdBooking = await booking.save();
  res.status(201).json(createdBooking);
});

// @desc    Get all booking requests
// @route   GET /api/bookings
// @access  Private/Admin
router.get('/', protect, admin, async (req, res) => {
  const bookings = await Booking.find({}).populate('property', 'title');
  res.json(bookings);
});

// --- NEW: DELETE A BOOKING REQUEST ---
// @route   DELETE /api/bookings/:id
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (booking) {
      await booking.deleteOne();
      res.json({ message: 'Booking request removed' });
    } else {
      res.status(404).json({ message: 'Booking not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

export default router;