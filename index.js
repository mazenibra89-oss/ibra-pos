const express = require('express');
const cors = require('cors');
require('dotenv').config();
const sequelize = require('./config/db');
const authRoutes = require('./routes/auth');

const app = express();

// Konfigurasi CORS
app.use(cors({
    origin: '*', // Di produksi nanti, ganti dengan domain frontend kamu
    methods: ['GET', 'POST', 'PUT', 'DELETE']
}));

app.use(express.json());

// Gunakan Routes
app.use('/api/auth', authRoutes);

// Test Route sederhana
app.get('/', (req, res) => res.send('API POS System is Running...'));

const PORT = process.env.PORT || 5000;

sequelize.sync().then(() => {
    app.listen(PORT, () => console.log(`Server aktif di port ${PORT}`));
}).catch(err => console.log('Database Error: ' + err));