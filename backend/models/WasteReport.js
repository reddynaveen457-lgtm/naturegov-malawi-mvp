const mongoose = require('mongoose');

const wasteReportSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  location: { type: String, required: true },
  description: { type: String, required: true },
  imageUrl: { type: String, default: '' },
  status: { type: String, enum: ['pending', 'in_progress', 'resolved'], default: 'pending' },
  summary: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('WasteReport', wasteReportSchema);
