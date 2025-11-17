const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  role: { type: String, enum: ['farmer', 'admin'], required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  contact: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
