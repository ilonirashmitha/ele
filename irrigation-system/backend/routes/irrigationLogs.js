const express = require('express');
const router = express.Router();
const IrrigationLog = require('../models/IrrigationLog');

// Get all irrigation logs
router.get('/', async (req, res) => {
  try {
    const logs = await IrrigationLog.find().populate('fieldId').sort({ date: -1 });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get logs for last 7 days
router.get('/last7days', async (req, res) => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const logs = await IrrigationLog.find({
      date: { $gte: sevenDaysAgo }
    }).sort({ date: 1 });
    
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get logs for last 4 weeks
router.get('/last4weeks', async (req, res) => {
  try {
    const fourWeeksAgo = new Date();
    fourWeeksAgo.setDate(fourWeeksAgo.getDate() - 28);
    
    const logs = await IrrigationLog.find({
      date: { $gte: fourWeeksAgo }
    }).sort({ date: 1 });
    
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get summary statistics
router.get('/summary', async (req, res) => {
  try {
    const logs = await IrrigationLog.find();
    
    const totalVolume = logs.reduce((sum, log) => sum + log.waterVolume, 0);
    const totalDuration = logs.reduce((sum, log) => sum + log.duration, 0);
    const count = logs.length;
    const avgDuration = count > 0 ? totalDuration / count : 0;
    
    res.json({
      totalVolume,
      totalIrrigations: count,
      avgDuration: Math.round(avgDuration)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new irrigation log
router.post('/', async (req, res) => {
  try {
    const logId = 'LOG' + Date.now();
    const log = new IrrigationLog({
      logId,
      ...req.body
    });
    
    const newLog = await log.save();
    res.status(201).json(newLog);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update irrigation log
router.put('/:id', async (req, res) => {
  try {
    const log = await IrrigationLog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    
    if (!log) {
      return res.status(404).json({ message: 'Log not found' });
    }
    
    res.json(log);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete irrigation log
router.delete('/:id', async (req, res) => {
  try {
    const log = await IrrigationLog.findByIdAndDelete(req.params.id);
    
    if (!log) {
      return res.status(404).json({ message: 'Log not found' });
    }
    
    res.json({ message: 'Log deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
