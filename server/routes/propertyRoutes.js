import express from 'express';
import Property from '../models/propertyModel.js';
import Review from '../models/reviewModel.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

/* =====================================================================
 *    1. PUBLIC ROUTES (Specific routes first)
 * ===================================================================== */

// @desc    Fetch properties with filtering OR get all properties for admin
// @route   GET /api/properties
router.get('/', async (req, res) => {
  try {
    if (req.query.all === 'true') {
      const allProperties = await Property.find({}).sort({ createdAt: -1 });
      return res.json(allProperties);
    }

    const { keyword, minPrice, maxPrice } = req.query;
    const query = {};

    if (keyword) {
      query.$or = [
        { title: { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } },
        { 'locationDetails.city': { $regex: keyword, $options: 'i' } },
        { 'locationDetails.state': { $regex: keyword, $options: 'i' } },
      ];
    }

    if (minPrice || maxPrice) {
      query.units = { $elemMatch: {} };
      if (minPrice) query.units.$elemMatch.price = { ...query.units.$elemMatch.price, $gte: Number(minPrice) };
      if (maxPrice) query.units.$elemMatch.price = { ...query.units.$elemMatch.price, $lte: Number(maxPrice) };
    }

    const properties = await Property.find(query).sort({ createdAt: -1 });
    res.json(properties);
  } catch (error) {
    console.error('Error fetching properties:', error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// @desc    Fetch featured properties for homepage
// @route   GET /api/properties/featured
router.get('/featured', async (req, res) => {
  try {
    const properties = await Property.find({ isFeatured: true }).sort({ createdAt: -1 }).limit(4);
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// @desc    Fetch 'new listing' properties for homepage
// @route   GET /api/properties/new-listings
router.get('/new-listings', async (req, res) => {
  try {
    const properties = await Property.find({ isNewListing: true }).sort({ createdAt: -1 }).limit(4);
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// @desc    Get related properties for a given property
// @route   GET /api/properties/related/:id
router.get('/related/:id', async (req, res) => {
    try {
        const currentProperty = await Property.findById(req.params.id);
        if (!currentProperty || !currentProperty.locationDetails.city) {
            return res.json([]);
        }
        const relatedProperties = await Property.find({
            'locationDetails.city': currentProperty.locationDetails.city,
            _id: { $ne: req.params.id }
        }).limit(4);
        res.json(relatedProperties);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});


/* =====================================================================
 *    2. ADMIN-ONLY ROUTES (Specific actions)
 * ===================================================================== */

// @desc    Create a property
// @route   POST /api/properties
// @access  Private/Admin
router.post('/', protect, admin, async (req, res) => {
  try {
    const { 
      title, description, status, units, images, projectGalleryImages,
      brochureUrl, yearBuilt, possessionDate, amenities, locationDetails, 
      projectName, agent 
    } = req.body;

    const property = new Property({
      title,
      description,
      status,
      units,
      images,
      projectGalleryImages,
      videoUrl,
      youtubeUrl, 
      brochureUrl,
      yearBuilt,
      possessionDate,
      amenities,
      locationDetails,
      projectName,
      agent: agent || req.user._id, 
      isFeatured: false,
      isNewListing: true,
    });
    
    const createdProperty = await property.save();
    res.status(201).json(createdProperty);

  } catch (error) {
    if (error.name === 'ValidationError') {
        const messages = Object.values(error.errors).map(val => val.message);
        return res.status(400).json({ message: messages.join(', ') });
    }
    console.error('Error creating property:', error);
    res.status(500).json({ message: 'Server Error' });
  }
});


/* =====================================================================
 *    3. PARAMETERIZED ROUTES (Routes with /:id must come last)
 * ===================================================================== */

// @desc    Create a new review for a property
// @route   POST /api/properties/:id/reviews
router.post('/:id/reviews', protect, async (req, res) => {
    const { rating, comment } = req.body;
    try {
        const property = await Property.findById(req.params.id);
        if (property) {
            // Check if this user has already reviewed this property
            const alreadyReviewed = await Review.findOne({ property: req.params.id, user: req.user._id });
            if (alreadyReviewed) {
                return res.status(400).json({ message: 'You have already reviewed this property' });
            }

            const review = new Review({
                name: req.user.name,
                rating: Number(rating),
                comment,
                user: req.user._id,
                property: req.params.id,
            });
            await review.save();

            // Fetch all reviews again to recalculate average
            const reviews = await Review.find({ property: req.params.id });
            property.reviews = reviews.map(r => r._id);
            property.numReviews = reviews.length;
            property.rating = (reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length).toFixed(1);

            await property.save();
            res.status(201).json({ message: 'Review added successfully' });
        } else {
            res.status(404).json({ message: 'Property not found' });
        }
    } catch (error) {
        console.error('Error adding review:', error);
        res.status(500).json({ message: 'Server Error' });
    }
});

// @desc    Toggle a property's 'isFeatured' status
// @route   PUT /api/properties/:id/toggle-featured
router.put('/:id/toggle-featured', protect, admin, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (property) {
      property.isFeatured = !property.isFeatured;
      const updatedProperty = await property.save();
      res.json(updatedProperty);
    } else {
      res.status(404).json({ message: 'Property not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// @desc    Toggle a property's 'isNewListing' status
// @route   PUT /api/properties/:id/toggle-new
router.put('/:id/toggle-new', protect, admin, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (property) {
      property.isNewListing = !property.isNewListing;
      const updatedProperty = await property.save();
      res.json(updatedProperty);
    } else {
      res.status(404).json({ message: 'Property not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// @desc    Fetch single property by ID
// @route   GET /api/properties/:id
router.get('/:id', async (req, res) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate('agent', 'name email profileImage phone')
      .populate({ 
        path: 'reviews', 
        populate: { 
          path: 'user', 
          select: 'name profileImage' 
        } 
      });
    if (property) {
      res.json(property);
    } else {
      res.status(404).json({ message: 'Property not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// @desc    Update a property's details
// @route   PUT /api/properties/:id
router.put('/:id', protect, admin, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (property) {
      Object.assign(property, req.body);
      const updatedProperty = await property.save();
      res.json(updatedProperty);
    } else {
      res.status(404).json({ message: 'Property not found' });
    }
  } catch (error) {
    console.error('Error updating property:', error);
    res.status(400).json({ message: 'Invalid property data', error: error.message });
  }
});

// @desc    Delete a property
// @route   DELETE /api/properties/:id
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (property) {
      // Also delete all reviews associated with this property
      await Review.deleteMany({ property: req.params.id });
      await property.deleteOne();
      res.json({ message: 'Property and associated reviews removed' });
    } else {
      res.status(404).json({ message: 'Property not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

export default router;