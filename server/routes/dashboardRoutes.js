import express from 'express';
import { protect, admin } from '../middleware/authMiddleware.js';
import Property from '../models/propertyModel.js';
import Booking from '../models/bookingModel.js';
import Contact from '../models/contactModel.js';

const router = express.Router();

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private/Admin
router.get('/stats', protect, admin, async (req, res) => {
  try {
    const { period = 'week' } = req.query;

    let startDate;
    const now = new Date();
    now.setHours(0, 0, 0, 0); // Set to the beginning of the day for accurate comparisons

    // Determine the start date based on the period
    switch (period) {
      case 'day':
        // Today
        startDate = new Date(now);
        break;
      case 'month':
        // Last 31 days
        startDate = new Date(new Date().setDate(now.getDate() - 31));
        break;
      case 'year':
        // Last 365 days
        startDate = new Date(new Date().setDate(now.getDate() - 365));
        break;
      case 'week':
      default:
        // Last 7 days
        startDate = new Date(new Date().setDate(now.getDate() - 6));
        break;
    }

    // A more flexible aggregation pipeline function
    const aggregateData = async (model, matchQuery = {}) => {
      const pipeline = [
        // 1. Filter documents created since the start date and apply any extra match conditions
        { $match: { createdAt: { $gte: startDate }, ...matchQuery } },
        // 2. Group documents by the date they were created
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
            count: { $sum: 1 },
          },
        },
        // 3. Sort the results by date
        { $sort: { _id: 1 } },
      ];
      return await model.aggregate(pipeline);
    };

    // Get total counts
    const totalProperties = await Property.countDocuments({});
    const totalBookings = await Booking.countDocuments({});
    const totalMessages = await Contact.countDocuments({});
    // --- NEW: Count total properties marked as new listings ---
    const totalNewListings = await Property.countDocuments({ isNewListing: true });

    // Get aggregated data for the graph
    const bookingsGraphData = await aggregateData(Booking);
    const messagesGraphData = await aggregateData(Contact);
    const propertiesGraphData = await aggregateData(Property);
    // --- NEW: Aggregate data for properties marked as new ---
    const newListingsGraphData = await aggregateData(Property, { isNewListing: true });

    // Send all the data in the JSON response
    res.json({
      totalProperties,
      totalBookings,
      totalMessages,
      totalNewListings, // <-- Send new total
      bookingsGraphData,
      messagesGraphData,
      propertiesGraphData,
      newListingsGraphData, // <-- Send new graph data
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ message: 'Server Error' });
  }
});

export default router;