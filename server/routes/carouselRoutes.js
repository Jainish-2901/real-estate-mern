import express from 'express';
import CarouselItem from '../models/carouselItemModel.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

/* =====================================================================
 *    1. SPECIFIC ROUTES (without an /:id parameter)
 * ===================================================================== */

// @desc    Fetch active carousel items for the public homepage
// @route   GET /api/carousel
// @access  Public
router.get('/', async (req, res) => {
  try {
    // Only find images and sort them correctly
    const items = await CarouselItem.find({ isActive: true, mediaType: 'image' }).sort({ sortOrder: 1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// @desc    Fetch ALL carousel items for the admin panel
// @route   GET /api/carousel/all
// @access  Private/Admin
router.get('/all', protect, admin, async (req, res) => {
  try {
    // Sort the list for the admin panel for consistency
    const items = await CarouselItem.find({}).sort({ sortOrder: 1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// @desc    Get a single carousel item by ID (for the edit page)
// @route   GET /api/carousel/:id
// @access  Private/Admin
router.get('/:id', protect, admin, async (req, res) => {
  try {
    const item = await CarouselItem.findById(req.params.id);
    if (item) {
      res.json(item);
    } else {
      res.status(404).json({ message: 'Carousel item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// @desc    Create a carousel item
// @route   POST /api/carousel
// @access  Private/Admin
router.post('/', protect, admin, async (req, res) => {
  try {
    // --- SIMPLIFIED: Only need mediaUrl and isActive from the body ---
    const { mediaUrl, isActive } = req.body;

    const lastItem = await CarouselItem.findOne().sort({ sortOrder: -1 });
    const newSortOrder = lastItem ? lastItem.sortOrder + 1 : 0;

    const item = new CarouselItem({ 
      mediaUrl, 
      isActive,
      mediaType: 'image', // Hard-code to 'image'
      sortOrder: newSortOrder
    });

    const createdItem = await item.save();
    res.status(201).json(createdItem);
  } catch (error) {
    console.error("Error creating carousel item:", error);
    res.status(500).json({ message: 'Server Error while creating item.' });
  }
});

// @desc    Update the order of two carousel items
// @route   PUT /api/carousel/reorder
// @access  Private/Admin
router.put('/reorder', protect, admin, async (req, res) => {
    const { item1_id, item2_id } = req.body;
    try {
        const item1 = await CarouselItem.findById(item1_id);
        const item2 = await CarouselItem.findById(item2_id);
        if (item1 && item2) {
            const tempOrder = item1.sortOrder;
            item1.sortOrder = item2.sortOrder;
            item2.sortOrder = tempOrder;
            await item1.save();
            await item2.save();
            res.json({ message: 'Items re-ordered successfully' });
        } else {
            res.status(404).json({ message: 'One or both items not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

/* =====================================================================
 *    2. PARAMETERIZED ROUTES (with an /:id parameter)
 * ===================================================================== */

// @desc    Update a carousel item
// @route   PUT /api/carousel/:id
// @access  Private/Admin
router.put('/:id', protect, admin, async (req, res) => {
  try {
    // --- SIMPLIFIED: Only need mediaUrl and isActive from the body ---
    const { mediaUrl, isActive } = req.body;
    const item = await CarouselItem.findById(req.params.id);

    if (item) {
      item.mediaUrl = mediaUrl;
      item.isActive = isActive;
      const updatedItem = await item.save();
      res.json(updatedItem);
    } else {
      res.status(404).json({ message: 'Item not found' });
    }
  } catch(error) {
    console.error("Error updating carousel item:", error);
    res.status(500).json({ message: 'Server Error while updating item.' });
  }
});


// @desc    Delete a carousel item
// @route   DELETE /api/carousel/:id
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const item = await CarouselItem.findById(req.params.id);
    if (item) {
      await item.deleteOne();
      res.json({ message: 'Item removed' });
    } else {
      res.status(404).json({ message: 'Item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

export default router;