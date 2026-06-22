const mongoose = require('mongoose');

const landRecordSchema = new mongoose.Schema({
  ownerName: { type: String, required: true },
  location: { type: String, required: true },
  size: { type: String, required: true },
  description: { type: String, default: '' },
  registeredBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model('LandRecord', landRecordSchema);
