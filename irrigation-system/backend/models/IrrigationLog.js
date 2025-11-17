const mongoose = require('mongoose');

const irrigationLogSchema = new mongoose.Schema({
  logId: {
    type: String,
    required: true,
    unique: true
  },
  fieldId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Field',
    required: true
  },
  cropType: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  waterVolume: {
    type: Number,
    required: true
  },
  duration: {
    type: Number,
    required: true
  },
  waterSource: {
    type: String,
    required: true
  },
  remarks: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('IrrigationLog', irrigationLogSchema);
