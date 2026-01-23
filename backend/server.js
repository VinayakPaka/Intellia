require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const OpenAI = require('openai');

// Models
const { User, Task, Event, Reminder } = require('./models');

// Middleware
const auth = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'intellia_secret_key_2024';

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/intellia')
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Initialize Perplexity AI (OpenAI compatible)
const openai = new OpenAI({
  apiKey: process.env.PERPLEXITY_API_KEY,
  baseURL: 'https://api.perplexity.ai',
});

// AI Prompts - Optimized for better responses
const prompts = {
  meaning: (text) => `You are an expert at explaining concepts clearly. Analyze and explain the meaning of the following text in simple, easy-to-understand terms. Break down complex ideas into digestible parts. If there are multiple interpretations, mention the most common one. Keep your explanation concise but comprehensive.

Text to explain: "${text}"

Provide a clear explanation that helps the user understand what this text means.`,

  rephrase: (text) => `You are a professional writing assistant. Rephrase the following text to make it more professional, clear, and polished while maintaining the original meaning and intent. Improve the sentence structure and word choice without changing the core message. If the text is already professional, offer an alternative phrasing that sounds natural and sophisticated.

Original text: "${text}"

Provide a professionally rephrased version that is clear, concise, and well-articulated.`,

  translate: (text) => `You are a professional translator. Detect the language of the following text and translate it accurately:
- If the text is in English, translate it to Hindi (Devanagari script).
- If the text is in Hindi, translate it to English.
- If it's in another language, translate it to English.
Maintain the tone, context, and nuances of the original text. Provide ONLY the translation without any explanations or additional commentary.

Text to translate: "${text}"

Translation:`,

  simplify: (text) => `You are an expert at making complex information accessible. Simplify the following text using simple, everyday words that anyone can understand. Break down jargon, technical terms, or complex concepts into plain language. Aim for clarity and brevity while preserving the essential meaning.

Complex text: "${text}"

Provide a simplified version using common words and short sentences that are easy to grasp.`,
};

// ==================== AUTH ROUTES ====================

// Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const user = new User({ name, email, password });
    await user.save();

    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '30d' });

    res.status(201).json({
      message: 'User registered successfully',
      user: { id: user._id, name: user.name, email: user.email },
      token,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '30d' });

    res.json({
      message: 'Login successful',
      user: { id: user._id, name: user.name, email: user.email },
      token,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get current user
app.get('/api/auth/me', auth, async (req, res) => {
  res.json({ user: { id: req.user._id, name: req.user.name, email: req.user.email } });
});

// ==================== TASKS ROUTES ====================

app.get('/api/tasks', auth, async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/tasks', auth, async (req, res) => {
  try {
    const task = new Task({ ...req.body, userId: req.userId });
    await task.save();
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/tasks/:id', auth, async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/tasks/:id', auth, async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== EVENTS ROUTES ====================

app.get('/api/events', auth, async (req, res) => {
  try {
    const events = await Event.find({ userId: req.userId }).sort({ date: 1, startTime: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/events', auth, async (req, res) => {
  try {
    const event = new Event({ ...req.body, userId: req.userId });
    await event.save();
    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/events/:id', auth, async (req, res) => {
  try {
    const event = await Event.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true }
    );
    if (!event) return res.status(404).json({ error: 'Event not found' });
    res.json(event);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/events/:id', auth, async (req, res) => {
  try {
    const event = await Event.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!event) return res.status(404).json({ error: 'Event not found' });
    res.json({ message: 'Event deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== REMINDERS ROUTES ====================

app.get('/api/reminders', auth, async (req, res) => {
  try {
    const reminders = await Reminder.find({ userId: req.userId }).sort({ date: 1, time: 1 });
    res.json(reminders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/reminders', auth, async (req, res) => {
  try {
    const reminder = new Reminder({ ...req.body, userId: req.userId });
    await reminder.save();
    res.status(201).json(reminder);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/reminders/:id', auth, async (req, res) => {
  try {
    const reminder = await Reminder.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true }
    );
    if (!reminder) return res.status(404).json({ error: 'Reminder not found' });
    res.json(reminder);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/reminders/:id', auth, async (req, res) => {
  try {
    const reminder = await Reminder.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!reminder) return res.status(404).json({ error: 'Reminder not found' });
    res.json({ message: 'Reminder deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== AI ROUTES ====================

app.post('/api/ai/process', async (req, res) => {
  try {
    const { text, action } = req.body;
    if (!text || !action || !prompts[action]) {
      return res.status(400).json({ error: 'Invalid request' });
    }

    console.log(`Using Perplexity model: sonar`);
    const completion = await openai.chat.completions.create({
      model: 'sonar',
      messages: [
        { 
          role: 'system', 
          content: 'You are Intellia AI, an intelligent assistant integrated into a productivity app. Your purpose is to help users understand, rephrase, translate, and simplify text to boost their productivity. Always provide accurate, helpful, and context-aware responses. Be concise yet comprehensive. Adapt your tone to match the user\'s needs - professional for rephrasing, clear for explanations, accurate for translations, and simple for simplifications.'
        },
        { role: 'user', content: prompts[action](text) }
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const aiResponse = completion.choices[0].message.content;
    console.log('Perplexity Response received successfully');

    res.json({ success: true, result: aiResponse });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Intellia Backend is running', mongodb: mongoose.connection.readyState === 1 });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Intellia Backend running on http://0.0.0.0:${PORT}`);
  console.log(`📡 API: http://localhost:${PORT}/api`);
});
