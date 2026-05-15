const express = require('express');
const router = express.Router();
const Stock = require('../models/Stock');
const calculateScore = require('../utils/calculateScore');

// POST /api/stocks — Add or update a stock
router.post('/', async (req, res) => {
    try {
        const { name, revenueGrowth, profitGrowth, roe, debt, peRatio } = req.body;

        if (!name) {
            return res.status(400).json({ error: 'Stock name is required' });
        }

        const score = calculateScore({ revenueGrowth, profitGrowth, roe, debt, peRatio: peRatio || 0 });

        // Upsert: update if exists, create if not
        const stock = await Stock.findOneAndUpdate(
            { name: name.trim() },
            {
                revenueGrowth,
                profitGrowth,
                roe,
                debt,
                peRatio: peRatio || 0,
                score,
                updatedAt: Date.now(),
            },
            { new: true, upsert: true, runValidators: true }
        );

        res.status(200).json(stock);
    } catch (err) {
        if (err.code === 11000) {
            return res.status(400).json({ error: 'Stock with this name already exists' });
        }
        res.status(500).json({ error: err.message });
    }
});

// GET /api/stocks — Get all stocks sorted by score (descending)
router.get('/', async (req, res) => {
    try {
        const stocks = await Stock.find().sort({ score: -1 });
        res.status(200).json(stocks);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/stocks/:id — Get a single stock by ID
router.get('/:id', async (req, res) => {
    try {
        const stock = await Stock.findById(req.params.id);
        if (!stock) {
            return res.status(404).json({ error: 'Stock not found' });
        }
        res.status(200).json(stock);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
