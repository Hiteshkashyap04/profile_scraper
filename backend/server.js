const express = require('express');
const cors = require('cors');
const scrapeRoutes = require('./routes/scrape.routes');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors()); // Allow requests from Chrome Extension
// Important: Increase limit because HTML strings can be large
app.use(express.json({ limit: '50mb' })); 

// Routes
app.use('/api', scrapeRoutes);

// Health Check
app.get('/', (req, res) => {
    res.send('Scraper Backend is Running...');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});