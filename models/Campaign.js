const mongoose = require('mongoose');

const campaignSchema = new mongoose.Schema({
  totalGoal: {
    type: Number,
    required: true,
    default: 50000,
  },
  totalDonated: {
    type: Number,
    required: true,
    default: 12500,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Campaign', campaignSchema);