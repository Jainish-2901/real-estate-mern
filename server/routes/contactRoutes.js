import express from 'express';
import Contact from '../models/contactModel.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// @desc    Create a new contact message
// @route   POST /api/contacts
// @access  Public
router.post('/', async (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  const contactMessage = new Contact({ name, email, phone, subject, message });
  const createdMessage = await contactMessage.save();
  res.status(201).json(createdMessage);
});

// @desc    Get all contact messages
// @route   GET /api/contacts
// @access  Private/Admin
router.get('/', protect, admin, async (req, res) => {
  const messages = await Contact.find({});
  res.json(messages);
});

// --- ADD THE NEW DELETE ROUTE ---
router.delete('/:id', protect, admin, async (req, res) => {
    try {
      const message = await Contact.findById(req.params.id);
  
      if (message) {
        await message.deleteOne();
        res.json({ message: 'Contact message removed' });
      } else {
        res.status(404).json({ message: 'Message not found' });
      }
    } catch (error) {
      res.status(500).json({ message: 'Server Error' });
    }
});

export default router;