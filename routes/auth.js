const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const verifyToken = require('../middleware/auth'); // Pastikan pathnya sesuai

// Route POST /api/auth/register
router.post('/register', authController.register);

// Route POST /api/auth/login
router.post('/login', authController.login);

// Route POST /api/auth/logout (Diproteksi: harus kirim token untuk logout)
router.post('/logout', verifyToken, authController.logout);

module.exports = router;