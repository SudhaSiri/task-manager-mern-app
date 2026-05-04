const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// ✅ ROOT ROUTE (fixes 404 error)
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Task Manager API is running 🚀'
  });
});

// Routes
app.use('/api/tasks', require('./routes/taskRoutes'));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch((err) => console.log('MongoDB error:', err));

// IMPORTANT: Render port fix
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});