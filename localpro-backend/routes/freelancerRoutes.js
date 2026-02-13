const express = require('express');
const Freelancer = require('../models/Freelancer');
const { professions, getProfessionById } = require('../utils/professions');
const router = express.Router();

router.get('/professions', (req, res) => res.json({ success: true, data: professions }));

router.post('/register', async (req, res) => {
  try {
    const body = req.body;
    if (body.rupeesPerHour > 1000)
      return res.status(400).json({ success: false, message: 'Max ₹1000/hr' });

    if (await Freelancer.findOne({ phoneNumber: body.phoneNumber }))
      return res.status(400).json({ success: false, message: 'Phone already registered' });

    const prof = getProfessionById(body.profession);
    const f = new Freelancer({
      fullName: body.fullName,
      profession: body.profession,
      phoneNumber: body.phoneNumber,
      location: {
        city: body.location.city,
        area: body.location.area,
        coordinates: {
          latitude: body.location.latitude,
          longitude: body.location.longitude
        }
      },
      experience: body.experience,
      rupeesPerHour: body.rupeesPerHour,
      profilePicture: prof ? prof.icon : '👤'
    });
    await f.save();
    res.json({ success: true, message: 'Registered', data: f });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

router.get('/search', async (req, res) => {
  const freelancers = await Freelancer.find({ isActive: true }).lean();
  res.json({ success: true, data: freelancers });
});

router.get('/:id', async (req, res) => {
  const f = await Freelancer.findById(req.params.id);
  if (!f) return res.status(404).json({ success: false });
  res.json({ success: true, data: f });
});

module.exports = router;