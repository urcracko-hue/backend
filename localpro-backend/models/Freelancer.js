const mongoose = require('mongoose');

const freelancerSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  profession: { type: String, required: true },
  phoneNumber: { type: String, required: true, unique: true },
  location: {
    city: String,
    area: String,
    coordinates: { latitude: Number, longitude: Number }
  },
  experience: Number,
  rupeesPerHour: { type: Number, max: 1000 },
  profilePicture: String,
  isActive: { type: Boolean, default: true },
  isVerified: { type: Boolean, default: false }
});

module.exports = mongoose.model('Freelancer', freelancerSchema);