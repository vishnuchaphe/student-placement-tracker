const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

const mongoose = require('mongoose');

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/student-placement')
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));

const applicationSchema = new mongoose.Schema({
    company: { type: String, required: true },
    position: { type: String, required: true },
    status: { 
        type: String, 
        enum: ['Applied', 'Interview', 'Selected', 'Rejected'], 
        default: 'Applied' 
    },
    dateApplied: { type: Date, default: Date.now },
    notes: { type: String }
});

const Application = mongoose.model('Application', applicationSchema);

app.get('/', (req, res) => {
    res.send('Student Placement Tracker API is running!');
});

app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'Backend is working successfully'
    });
});

// GET all applications
app.get('/api/applications', async (req, res) => {
    try {
        const applications = await Application.find().sort({ dateApplied: -1 });
        res.json(applications);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST a new application
app.post('/api/applications', async (req, res) => {
    try {
        const application = new Application({
            company: req.body.company,
            position: req.body.position,
            status: req.body.status || 'Applied'
        });
        const newApplication = await application.save();
        res.status(201).json(newApplication);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE an application
app.delete('/api/applications/:id', async (req, res) => {
    try {
        const deletedApplication = await Application.findByIdAndDelete(req.params.id);
        if (!deletedApplication) return res.status(404).json({ message: 'Application not found' });
        res.json(deletedApplication);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET single application
app.get('/api/applications/:id', async (req, res) => {
    try {
        const application = await Application.findById(req.params.id);
        if (!application) return res.status(404).json({ message: 'Application not found' });
        res.json(application);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PATCH/update application status
app.patch('/api/applications/:id', async (req, res) => {
    try {
        const application = await Application.findByIdAndUpdate(
            req.params.id, 
            { status: req.body.status }, 
            { new: true, runValidators: true }
        );
        if (!application) return res.status(404).json({ message: 'Application not found' });
        res.json(application);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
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