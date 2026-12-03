
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const customerRoutes = require('./routes/customerRoutes');

const errorHandler = require('./middleware/errorMiddleware');

// Load environment variables
dotenv.config();

// Create Express application
const app = express();

// Middleware
const corsOptions = {
    origin: 'https://crm-frontend-black-ten.vercel.app',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));
app.use(express.json());

// Connect MongoDB
connectDB();

// Test route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'CRM Backend is working!'
    });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/customers', customerRoutes);

// Error handling middleware
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
