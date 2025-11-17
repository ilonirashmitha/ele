const express = require('express');
const router = express.Router();
const Field = require('../models/Field');

// Get all fields
router.get('/', async (req, res) => {
  try {
    const fields = await Field.find().populate('userId');
    res.json(fields);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get field by ID
router.get('/:id', async (req, res) => {
  try {
    const field = await Field.findById(req.params.id).populate('userId');
    if (!field) {
      return res.status(404).json({ message: 'Field not found' });
    }
    res.json(field);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new field
router.post('/', async (req, res) => {
  try {
    const fieldId = 'FIELD' + Date.now();
    const field = new Field({
      fieldId,
      ...req.body
    });
    
    const newField = await field.save();
    res.status(201).json(newField);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update field
router.put('/:id', async (req, res) => {
  try {
    const field = await Field.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    
    if (!field) {
      return res.status(404).json({ message: 'Field not found' });
    }
    
    res.json(field);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete field
router.delete('/:id', async (req, res) => {
  try {
    const field = await Field.findByIdAndDelete(req.params.id);
    
    if (!field) {
      return res.status(404).json({ message: 'Field not found' });
    }
    
    res.json({ message: 'Field deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
