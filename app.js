const express = require('express');
const app = express();

const taskRoutes = require('./routes/taskRoutes');

app.use(express.json());

// Root route (fix)
app.get('/', (req, res) => {
  res.send("🚀 Task API is running successfully!");
});

// API routes
app.use('/api', taskRoutes);

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});