// backend/server.js

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const postsRouter = require('./routes/posts');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware setup
app.use(cors());               // Enable Cross-Origin Resource Sharing (allow frontend to access backend)
app.use(bodyParser.json());    // Parse incoming JSON requests

// Connect to MongoDB
// IMPORTANT: Replace <your_mongo_uri> with your actual MongoDB connection string
mongoose.connect('mongodb+srv://mulagadavenkatasaipavansathwik23csm_db_user:SathwikMonu315@cluster32.flcfjsl.mongodb.net/?retryWrites=true&w=majority&appName=Cluster32', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const db = mongoose.connection;
db.on('error', (error) => console.error('MongoDB connection error:', error));
db.once('open', () => console.log('Connected to MongoDB'));

// Serve static frontend files
app.use(express.static(path.join(__dirname, 'public')));

// Use the posts routes for all requests to /api/posts
app.use('/api/posts', postsRouter);

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});