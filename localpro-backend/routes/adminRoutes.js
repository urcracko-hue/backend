const express = require('express');
const Freelancer = require('../models/Freelancer');
const router = express.Router();
const ADMIN_PASS = process.env.ADMIN_PASSCODE;

router.use((req, res, next) => {
  const pass = req.headers['x-admin-passcode'] || req.body.passcode;
  if (pass !== ADMIN_PASS) return res.status(401).json({ success: false });
  next();
});

router.get('/freelancers', async (req, res) => {
  const data = await Freelancer.find().sort({ createdAt: -1 });
  res.json({ success: true, data });
});

router.patch('/freelancers/:id', async (req, res) => {
  const f = await Freelancer.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ success: true, data: f });
});

router.delete('/freelancers/:id', async (req, res) => {
  await Freelancer.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;