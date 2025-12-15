require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const methodOverride = require('method-override');
const Program = require('./models/Program');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(methodOverride('_method'));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch(err => {
    console.error('❌ MongoDB Connection Error:', err.message);
    console.log('Please check your MONGO_URI in the .env file');
  });

// Routes

// Home Page - Display all programs
app.get('/', async (req, res) => {
  try {
    const { search, platform, page = 1, limit = 12 } = req.query;
    let query = {};

    // Search filter
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { earnings: { $regex: search, $options: 'i' } }
      ];
    }

    // Platform filter
    if (platform && platform !== 'all') {
      query.platform = platform;
    }

    const skip = (page - 1) * limit;
    const programs = await Program.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const totalPrograms = await Program.countDocuments(query);
    const totalPages = Math.ceil(totalPrograms / limit);

    res.render('index', {
      programs,
      currentPage: parseInt(page),
      totalPages,
      totalPrograms,
      search: search || '',
      platform: platform || 'all',
      limit: parseInt(limit)
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

// Program Details Page - NEW ROUTE
app.get('/programs/:id', async (req, res) => {
  try {
    const program = await Program.findById(req.params.id);
    if (!program) {
      return res.status(404).send('Program not found');
    }
    res.render('program-details', { program });
  } catch (error) {
    console.error(error);
    res.status(404).send('Program not found');
  }
});

// Admin Panel
app.get('/admin', async (req, res) => {
  try {
    const programs = await Program.find().sort({ createdAt: -1 });
    res.render('admin', { programs });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

// Create Program
app.post('/programs', async (req, res) => {
  try {
    const { name, earnings, platform, link, description } = req.body;
    await Program.create({ name, earnings, platform, link, description });
    res.redirect('/admin');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error creating program');
  }
});

// Edit Program Page
app.get('/programs/:id/edit', async (req, res) => {
  try {
    const program = await Program.findById(req.params.id);
    res.render('edit', { program });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

// Update Program
app.put('/programs/:id', async (req, res) => {
  try {
    const { name, earnings, platform, link, description } = req.body;
    await Program.findByIdAndUpdate(req.params.id, {
      name,
      earnings,
      platform,
      link,
      description
    });
    res.redirect('/admin');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error updating program');
  }
});

// Delete Program
app.delete('/programs/:id', async (req, res) => {
  try {
    await Program.findByIdAndDelete(req.params.id);
    res.redirect('/admin');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error deleting program');
  }
});

// API Routes for AJAX operations
app.get('/api/programs', async (req, res) => {
  try {
    const programs = await Program.find().sort({ createdAt: -1 });
    res.json(programs);
  } catch (error) {
    res.status(500).json({ error: 'Server Error' });
  }
});

app.delete('/api/programs/:id', async (req, res) => {
  try {
    await Program.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Error deleting program' });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 Admin Panel: http://localhost:${PORT}/admin`);
});
