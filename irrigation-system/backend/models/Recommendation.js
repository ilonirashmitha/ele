const mongoose = require('mongoose');

const recommendationSchema = new mongoose.Schema({
  recId: {
    type: String,
    required: true,
    unique: true
  },
  cropType: {
    type: String,
    required: true
  },
  condition: {
    type: String,
    enum: ['dry', 'moist'],
    required: true
  },
  frequencyPerWeek: {
    type: Number,
    required: true
  },
  volumePerHa: {
    type: Number,
    required: true
  },
  generatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Recommendation', recommendationSchema);
