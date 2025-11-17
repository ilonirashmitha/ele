const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const User = require('./models/User');
const Field = require('./models/Field');
const IrrigationLog = require('./models/IrrigationLog');
const Recommendation = require('./models/Recommendation');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/irrigation_db';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('MongoDB connected successfully');
}).catch(err => {
  console.log('MongoDB connection error:', err);
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

app.post('/api/users', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/fields', async (req, res) => {
  try {
    const field = new Field(req.body);
    await field.save();
    res.status(201).json(field);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/fields', async (req, res) => {
  try {
    const fields = await Field.find().populate('userId');
    res.json(fields);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/irrigation-logs', async (req, res) => {
  try {
    const log = new IrrigationLog(req.body);
    await log.save();
    res.status(201).json(log);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/irrigation-logs', async (req, res) => {
  try {
    const logs = await IrrigationLog.find().populate('fieldId').sort({ date: -1 });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/irrigation-logs/:id', async (req, res) => {
  try {
    const log = await IrrigationLog.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(log);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/irrigation-logs/:id', async (req, res) => {
  try {
    await IrrigationLog.findByIdAndDelete(req.params.id);
    res.json({ message: 'Log deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/dashboard/stats', async (req, res) => {
  try {
    const logs = await IrrigationLog.find();
    const totalWaterUsed = logs.reduce((sum, log) => sum + log.waterVolume, 0);
    const totalIrrigations = logs.length;
    const avgDuration = totalIrrigations > 0 
      ? logs.reduce((sum, log) => sum + log.duration, 0) / totalIrrigations 
      : 0;

    res.json({
      totalWaterUsed: totalWaterUsed.toFixed(2),
      totalIrrigations,
      avgDuration: avgDuration.toFixed(2)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/dashboard/chart-data', async (req, res) => {
  try {
    const { period } = req.query;
    const days = period === 'week' ? 7 : 28;
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    
    const logs = await IrrigationLog.find({ date: { $gte: startDate } }).sort({ date: 1 });
    
    const chartData = {};
    logs.forEach(log => {
      const dateKey = log.date.toISOString().split('T')[0];
      if (!chartData[dateKey]) {
        chartData[dateKey] = { date: dateKey, volume: 0, duration: 0, count: 0 };
      }
      chartData[dateKey].volume += log.waterVolume;
      chartData[dateKey].duration += log.duration;
      chartData[dateKey].count += 1;
    });
    
    const result = Object.values(chartData);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/recommendations', async (req, res) => {
  try {
    const recommendation = new Recommendation(req.body);
    await recommendation.save();
    res.status(201).json(recommendation);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/recommendations', async (req, res) => {
  try {
    const recommendations = await Recommendation.find().sort({ generatedAt: -1 });
    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/recommendations/generate', async (req, res) => {
  try {
    const { cropType, condition, rainfall } = req.query;
    
    const rules = {
      'Rice': { dry: { freq: 4, volume: 20000 }, moist: { freq: 2, volume: 15000 } },
      'Maize': { dry: { freq: 2, volume: 15000 }, moist: { freq: 1, volume: 10000 } },
      'Wheat': { dry: { freq: 3, volume: 18000 }, moist: { freq: 2, volume: 12000 } },
      'Cotton': { dry: { freq: 3, volume: 17000 }, moist: { freq: 2, volume: 13000 } }
    };
    
    const crop = rules[cropType] || rules['Maize'];
    const cond = condition || 'dry';
    const rec = crop[cond];
    
    let message = `Next irrigation in ${Math.ceil(7 / rec.freq)} days - Estimated ${rec.volume.toLocaleString()} L`;
    
    if (rainfall && parseFloat(rainfall) > 50) {
      message = `Recent rainfall > 50mm detected. Consider skipping next irrigation. ${message}`;
    }
    
    res.json({
      cropType: cropType || 'Maize',
      condition: cond,
      frequencyPerWeek: rec.freq,
      volumePerHa: rec.volume,
      message
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
