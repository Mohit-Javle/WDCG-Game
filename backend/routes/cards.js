const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Middleware to verify JWT
const auth = (req, res, next) => {
    const token = req.header('x-auth-token');
    if (!token) {
        console.log("Auth failed: No token provided");
        return res.status(401).json({ message: 'No token, authorization denied' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        console.log("Auth failed: Invalid token");
        res.status(401).json({ message: 'Token is not valid' });
    }
};

// Get all saved cards
router.get('/', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.userId);
        if (!user) {
            console.log(`GET /cards failed: User ${req.user.userId} not found`);
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user.savedCards || []);
    } catch (err) {
        console.error("GET /cards error:", err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Save a card
router.post('/', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.userId);
        if (!user) {
            console.log(`POST /cards failed: User ${req.user.userId} not found`);
            return res.status(404).json({ message: 'User not found' });
        }
        if (!user.savedCards) user.savedCards = [];

        // Push the new card
        user.savedCards.push(req.body);

        // Mark as modified if it's a mixed type or nested array
        user.markModified('savedCards');

        await user.save();
        console.log(`Card saved for user ${user.email}. Total cards: ${user.savedCards.length}`);
        res.status(201).json(user.savedCards);
    } catch (err) {
        console.error("POST /cards error:", err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Delete all cards (Clear Gallery)
router.delete('/', auth, async (req, res) => {
    console.log(`Attempting to clear gallery for user ID: ${req.user.userId}`);
    try {
        const user = await User.findById(req.user.userId);
        if (!user) {
            console.log(`DELETE /cards failed: User ${req.user.userId} not found`);
            return res.status(404).json({ message: 'User not found' });
        }

        user.savedCards = [];
        user.markModified('savedCards');
        await user.save();

        console.log(`Gallery cleared successfully for user: ${user.email}`);
        res.json({ message: 'Gallery cleared successfully' });
    } catch (err) {
        console.error("DELETE /cards error:", err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Delete a single card
router.delete('/:cardId', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        user.savedCards = (user.savedCards || []).filter(card => card.id !== req.params.cardId);
        user.markModified('savedCards');
        await user.save();

        console.log(`Card ${req.params.cardId} deleted for user: ${user.email}`);
        res.json(user.savedCards);
    } catch (err) {
        console.error("DELETE /cards/:id error:", err);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
