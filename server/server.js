const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Student Placement Tracker API is running!');
});

app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'Backend is working successfully'
    });
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

server.on('close', () => {
    console.log('Express server closed!');
});

server.on('error', (error) => {
    console.error('Server error:', error);
});