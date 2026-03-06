const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Register
router.post('/register', async (req, res) => {
    console.log(`Registration attempt for: ${req.body.email}`);
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            console.log("Registration failed: Missing email or password");
            return res.status(400).json({ message: 'Email and password are required' });
        }

        let user = await User.findOne({ email });
        if (user) {
            console.log(`Registration failed: User ${email} already exists`);
            return res.status(400).json({ message: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        user = new User({ email, password: hashedPassword });
        await user.save();

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);
        console.log(`User registered successfully: ${email}`);
        res.status(201).json({ token, email: user.email });
    } catch (err) {
        console.error("Registration error:", err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Login
router.post('/login', async (req, res) => {
    console.log(`Login attempt for: ${req.body.email}`);
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            console.log(`Login failed: User ${email} not found`);
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            console.log(`Login failed: Wrong password for ${email}`);
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);
        console.log(`User logged in successfully: ${email}`);
        res.json({ token, email: user.email });
    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
