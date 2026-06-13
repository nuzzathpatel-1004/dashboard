const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');

// GET all attendance records
router.get('/', async (req, res) => {
  try {
    const records = await Attendance.findAll({ order: [['date', 'DESC']] });
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET attendance by date
router.get('/date/:date', async (req, res) => {
  try {
    const records = await Attendance.findAll({ where: { date: req.params.date } });
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST mark attendance
router.post('/', async (req, res) => {
  try {
    const { studentId, studentName, date, status } = req.body;
    
    // Ek student ki ek din ki attendance ek hi baar
    const [attendance, created] = await Attendance.findOrCreate({
      where: { studentId, date },
      defaults: { studentName, status }
    });

    if (!created) {
      // Agar pehle se hai to update kar do
      await attendance.update({ status });
    }

    res.json(attendance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;