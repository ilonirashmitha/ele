const express = require('express');
const router = express.Router();
const Recommendation = require('../models/Recommendation');

// Predefined recommendation rules
const recommendationRules = [
  { cropType: 'Rice', condition: 'dry', frequencyPerWeek: 4, volumePerHa: 20000 },
  { cropType: 'Rice', condition: 'moist', frequencyPerWeek: 2, volumePerHa: 15000 },
  { cropType: 'Maize', condition: 'dry', frequencyPerWeek: 3, volumePerHa: 15000 },
  { cropType: 'Maize', condition: 'moist', frequencyPerWeek: 2, volumePerHa: 10000 },
  { cropType: 'Wheat', condition: 'dry', frequencyPerWeek: 3, volumePerHa: 12000 },
  { cropType: 'Wheat', condition: 'moist', frequencyPerWeek: 2, volumePerHa: 8000 },
  { cropType: 'Cotton', condition: 'dry', frequencyPerWeek: 4, volumePerHa: 18000 },
  { cropType: 'Cotton', condition: 'moist', frequencyPerWeek: 2, volumePerHa: 12000 }
];

// Get recommendation based on crop and condition
router.get('/', async (req, res) => {
  try {
    const { cropType, condition, rainfall } = req.query;
    
    if (!cropType || !condition) {
      return res.status(400).json({ message: 'cropType and condition are required' });
    }
    
    const rule = recommendationRules.find(
      r => r.cropType.toLowerCase() === cropType.toLowerCase() && 
           r.condition.toLowerCase() === condition.toLowerCase()
    );
    
    if (!rule) {
      return res.status(404).json({ message: 'No recommendation found for this combination' });
    }
    
    // Weather-based adjustment
    let adjustedFrequency = rule.frequencyPerWeek;
    let adjustedVolume = rule.volumePerHa;
    let weatherAdvice = '';
    
    if (rainfall && parseFloat(rainfall) > 50) {
      weatherAdvice = 'Recent rainfall detected (>50mm). Consider skipping next irrigation.';
      adjustedFrequency = Math.max(1, adjustedFrequency - 1);
    }
    
    // Calculate next irrigation date
    const daysUntilNext = Math.ceil(7 / adjustedFrequency);
    const nextIrrigationDate = new Date();
    nextIrrigationDate.setDate(nextIrrigationDate.getDate() + daysUntilNext);
    
    res.json({
      cropType: rule.cropType,
      condition: rule.condition,
      frequencyPerWeek: adjustedFrequency,
      volumePerHa: adjustedVolume,
      nextIrrigationIn: `${daysUntilNext} days`,
      estimatedVolume: `${adjustedVolume} L`,
      weatherAdvice,
      generatedAt: new Date()
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all recommendation rules
router.get('/rules', async (req, res) => {
  try {
    res.json(recommendationRules);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
