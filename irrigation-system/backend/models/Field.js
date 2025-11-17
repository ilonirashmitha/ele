const mongoose = require('mongoose');

const fieldSchema = new mongoose.Schema({
  fieldId: {
    type: String,
    required: true,
    unique: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  fieldName: {
    type: String,
    required: true
  },
  area: {
    type: Number,
    required: true
  },
  areaUnit: {
    type: String,
    enum: ['ha', 'acres'],
    default: 'ha'
  },
  cropType: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Field', fieldSchema);
