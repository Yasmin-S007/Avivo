const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const userRoutes = require('./routes/userRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/users', userRoutes);

// Root endpoint
app.get('/', (req, res) => {
    res.send('User Management API is running...');
});

const db = require('./config/db');

// Check database connection
db.getConnection()
    .then(connection => {
        console.log('Database connected successfully.');
        connection.release();
    })
    .catch(err => {
        console.error('Database connection failed:', err.message);
    });

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

