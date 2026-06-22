const express = require('express');
const TourismBooking = require('../models/TourismBooking');
const { auth, adminOnly } = require('../middleware/auth');

const router = express.Router();

const experiences = [
  { id: 'exp-1', name: 'Lake Malawi Beach Resort', type: 'hotel', location: 'Mangochi', price: 120, rating: 4.5, description: 'Beautiful lakeside resort with stunning views of Lake Malawi. Enjoy water sports, fishing, and relaxation.', image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=400' },
  { id: 'exp-2', name: 'Liwonde National Park Safari', type: 'experience', location: 'Liwonde', price: 85, rating: 4.8, description: 'Guided safari through one of Malawi\'s premier wildlife reserves. See elephants, hippos, and rare birds.', image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400' },
  { id: 'exp-3', name: 'Mount Mulanje Hiking Lodge', type: 'hotel', location: 'Mulanje', price: 65, rating: 4.3, description: 'Base camp lodge for hikers exploring the majestic Mount Mulanje massif.', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400' },
  { id: 'exp-4', name: 'Cape Maclear Diving', type: 'experience', location: 'Cape Maclear', price: 95, rating: 4.7, description: 'World-class freshwater diving in crystal clear waters. See colorful cichlid fish unique to Lake Malawi.', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400' },
  { id: 'exp-5', name: 'Zomba Plateau Hotel', type: 'hotel', location: 'Zomba', price: 80, rating: 4.2, description: 'Historic hotel on the Zomba Plateau with panoramic views and colonial-era charm.', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400' },
  { id: 'exp-6', name: 'Nkhata Bay Cultural Tour', type: 'experience', location: 'Nkhata Bay', price: 45, rating: 4.6, description: 'Immerse yourself in local Tonga culture with village visits, traditional music, and local cuisine.', image: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=400' },
];

router.get('/experiences', auth, async (req, res) => {
  try {
    const { type } = req.query;
    if (type) {
      return res.json(experiences.filter((e) => e.type === type));
    }
    res.json(experiences);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/bookings', auth, async (req, res) => {
  try {
    const { experienceId, name, email, phone, date, guests, notes } = req.body;
    const experience = experiences.find((e) => e.id === experienceId);
    if (!experience) {
      return res.status(404).json({ message: 'Experience not found' });
    }
    const booking = new TourismBooking({
      user: req.user._id,
      experienceId,
      experienceName: experience.name,
      name,
      email,
      phone,
      date,
      guests,
      notes,
    });
    await booking.save();
    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/bookings', auth, async (req, res) => {
  try {
    const query = req.user.role === 'admin' ? {} : { user: req.user._id };
    const bookings = await TourismBooking.find(query)
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
