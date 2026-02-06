const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Fungsi Register
exports.register = async (req, res) => {
    try {
        const { username, password, role } = req.body;

        // Cek apakah user sudah ada
        const userExists = await User.findOne({ where: { username } });
        if (userExists) return res.status(400).json({ message: "Username sudah digunakan" });

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Simpan ke database
        const newUser = await User.create({
            username,
            password: hashedPassword,
            role: role || 'cashier'
        });

        res.status(201).json({ 
            message: "Registrasi berhasil", 
            user: { id: newUser.id, username: newUser.username } 
        });
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error", error: err.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;

        // 1. Cari user
        const user = await User.findOne({ where: { username } });
        if (!user) return res.status(404).json({ message: "User tidak ditemukan" });

        // 2. Validasi password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Password salah" });

        // 3. Konfigurasi JWT
        const secret = process.env.JWT_SECRET;
        const expiresIn = '24h'; // Token berlaku selama 24 jam

        const token = jwt.sign(
            { id: user.id, role: user.role },
            secret,
            { expiresIn: expiresIn }
        );

        // 4. Kirim Response
        res.status(200).json({
            message: "Login sukses",
            accessToken: token,
            tokenType: "Bearer",
            expiresIn: expiresIn, // Memberitahu frontend durasi token
            user: {
                id: user.id,
                username: user.username,
                role: user.role
            }
        });
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error", error: err.message });
    }
};

// Fungsi Logout
exports.logout = async (req, res) => {
    try {
        // Pada JWT stateless, logout sebenarnya dilakukan di sisi client 
        // dengan menghapus token. Namun kita kirim response sukses.
        
        res.status(200).json({
            message: "Logout berhasil. Silakan hapus token dari storage frontend.",
            instruction: "Client harus menghapus AccessToken dari localStorage/SessionStorage"
        });
    } catch (err) {
        res.status(500).json({ message: "Gagal logout", error: err.message });
    }
};