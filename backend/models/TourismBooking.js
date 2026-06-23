const mongoose = require('mongoose');

const tourismBookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  experienceId: { type: String, required: true },
  experienceName: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, default: '' },
  date: { type: Date, required: true },
  guests: { type: Number, default: 1 },
  notes: { type: String, default: '' },
  status: { type: String, enum: ['pending', 'confirmed', 'cancelled'], default: 'pending' },
}, { timestamps: true });

module.exports = mongoose.model('TourismBooking', tourismBookingSchema);
