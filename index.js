const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const cors = require('cors');

// Load env
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Root test route
app.get('/test', (req, res) => res.send('Server is running! 🌟'));

// Routes
app.use('/api/auth', require('./routes/authRoutes.js'));
app.use('/api/admin', require('./routes/adminRoutes.js'));
app.use('/api/doctor', require('./routes/doctorRoutes.js'));
app.use('/api/reception', require('./routes/receptionRoutes.js'));
app.use('/api/patient', require('./routes/patientRoutes.js'));
app.use('/api/analytics', require('./routes/analyticsRoutes.js'));

// Error handling
const { errorHandler, notFound } = require('./middleware/errorMiddleware');
app.use(notFound);
app.use(errorHandler);

// Start server AFTER DB connection
const PORT = process.env.PORT || 5000;
connectDB()
  .then(() => {
    console.log("✅ Database connected successfully");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error("❌ Database connection failed:", err.message);
  });