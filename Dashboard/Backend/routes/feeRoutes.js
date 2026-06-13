const express = require('express');
const router = express.Router();
const Fee = require('../models/Fee');

router.get('/', async (req, res) => {
  const fees = await Fee.findAll();
  res.json(fees);
});

router.post('/', async (req, res) => {
  try {
    const newFee = await Fee.create(req.body);
    res.json(newFee);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;