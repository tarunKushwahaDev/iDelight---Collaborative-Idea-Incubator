const express = require('express');
const router = express.Router();
const Investor = require('../models/Investor');
const Notification = require('../models/Notification');

// Get investor profile (requires auth in real app)
router.get('/profile', async (req, res) => {
  // For demo, assume investorId is sent as query param
  const investorId = req.query.investorId;
  try {
    const investor = await Investor.findById(investorId).select('-password');
    res.json(investor);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Get notifications
router.get('/notifications', async (req, res) => {
  // For demo, assume investorId is sent as query param
  const investorId = req.query.investorId;
  try {
    const notifications = await Notification.find({ investor: investorId }).sort({ createdAt: -1 });
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch notifications' });
  }
});

module.exports = router;
