const mongoose = require('mongoose');

const stockSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    revenueGrowth: {
        type: Number,
        required: true,
    },
    profitGrowth: {
        type: Number,
        required: true,
    },
    roe: {
        type: Number,
        required: true,
    },
    debt: {
        type: Number,
        required: true,
    },
    peRatio: {
        type: Number,
        default: 0,
    },
    score: {
        type: Number,
        default: 0,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Stock', stockSchema);
