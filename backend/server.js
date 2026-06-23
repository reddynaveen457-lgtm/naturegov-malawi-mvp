const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const wasteRoutes = require('./routes/waste');
const agricultureRoutes = require('./routes/agriculture');
const tourismRoutes = require('./routes/tourism');
const landRoutes = require('./routes/land');
const dashboardRoutes = require('./routes/dashboard');

const app = express();

connectDB();

const corsOptions = {
  origin: process.env.FRONTEND_URL || '*',
  credentials: true,
};
app.use(cors(corsOptions));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', authRoutes);
app.use('/api/waste', wasteRoutes);
app.use('/api/agriculture', agricultureRoutes);
app.use('/api/tourism', tourismRoutes);
app.use('/api/land', landRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', name: 'NatureGov Malawi API', version: '1.0.0' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`NatureGov Malawi API running on port ${PORT}`);
});
