const express = require('express');
const WasteReport = require('../models/WasteReport');
const LandRecord = require('../models/LandRecord');
const TourismBooking = require('../models/TourismBooking');
const User = require('../models/User');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.get('/stats', auth, async (req, res) => {
  try {
    const [wasteCount, landCount, tourismCount, userCount] = await Promise.all([
      WasteReport.countDocuments(),
      LandRecord.countDocuments(),
      TourismBooking.countDocuments(),
      User.countDocuments(),
    ]);

    const wasteByStatus = await WasteReport.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    const bookingsByStatus = await TourismBooking.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    const recentWaste = await WasteReport.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('user', 'name');

    const monthlyWaste = await WasteReport.aggregate([
      {
        $group: {
          _id: { $month: '$createdAt' },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    const monthlyBookings = await TourismBooking.aggregate([
      {
        $group: {
          _id: { $month: '$createdAt' },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.json({
      totals: { wasteReports: wasteCount, landRecords: landCount, tourismBookings: tourismCount, users: userCount },
      wasteByStatus,
      bookingsByStatus,
      recentWaste,
      monthlyWaste,
      monthlyBookings,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
