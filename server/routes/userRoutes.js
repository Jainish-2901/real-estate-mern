import express from 'express';
import User from '../models/userModel.js';
import { protect, admin } from '../middleware/authMiddleware.js'; 
import jwt from 'jsonwebtoken';

const router = express.Router();

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};


// --- NEW: REGISTER A NEW USER ---
// @route   POST /api/users/register
// @access  Public
router.post('/register', async (req, res) => {
    const { name, email, password } = req.body;
    const userExists = await User.findOne({ email });

    if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
    }

    // isAdmin defaults to false in our model, so new users are customers
    const user = await User.create({ name, email, password });

    if (user) {
        // Log the user in immediately after registration
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin,
            token: generateToken(user._id),
        });
    } else {
        res.status(400).json({ message: 'Invalid user data' });
    }
});


router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id),
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
});


// --- NEW: GET USER PROFILE ---
// @route   GET /api/users/profile
// @access  Private
router.get('/profile', protect, async (req, res) => {
    // req.user is added by the 'protect' middleware
    const user = await User.findById(req.user._id);
    if (user) {
        res.json({
            _id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin,
            profileImage: user.profileImage, phone: user.phone, phone2: user.phone2,
            officeAddress: user.officeAddress, googleMapLink: user.googleMapLink
        });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
});

// --- NEW: UPDATE USER PROFILE ---
// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
router.put('/profile', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (user) {
            user.name = req.body.name || user.name;
            user.email = req.body.email || user.email;
            
            // Only update the profile image if a new one is provided in the request
            if (req.body.profileImage) {
                user.profileImage = req.body.profileImage;
            }

            user.phone = req.body.phone || user.phone;
            user.phone2 = req.body.phone2 || user.phone2;
            user.officeAddress = req.body.officeAddress || user.officeAddress;
            user.googleMapLink = req.body.googleMapLink || user.googleMapLink;

            const updatedUser = await user.save();

            // Send back a complete user object for the context update
            res.json({
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                isAdmin: updatedUser.isAdmin,
                token: generateToken(updatedUser._id), // Generate a new token in case info changed
                profileImage: updatedUser.profileImage, // THIS IS THE CRUCIAL PART
                // also include other fields if your context uses them
                phone: updatedUser.phone,
                phone2: updatedUser.phone2,
                officeAddress: updatedUser.officeAddress,
                googleMapLink: updatedUser.googleMapLink,
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// --- NEW: UPDATE USER PASSWORD ---
// @route   PUT /api/users/profile/password
// @access  Private
router.put('/profile/password', protect, async (req, res) => {
    const user = await User.findById(req.user._id);
    const { currentPassword, newPassword } = req.body;

    if (user && (await user.matchPassword(currentPassword))) {
        user.password = newPassword; // The pre-save hook will hash this
        await user.save();
        res.json({ message: 'Password updated successfully' });
    } else {
        res.status(401).json({ message: 'Invalid current password' });
    }
});

// --- NEW: GET ALL USERS FOR ADMIN ---
// @route   GET /api/users
// @access  Private/Admin
router.get('/', protect, admin, async (req, res) => {
    try {
        const users = await User.find({}).select('-password'); // Find all users, exclude password
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

export default router;