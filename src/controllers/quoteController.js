const quotes = require('../data/quotes');

function getRandomQuote(_req, res) {
    const idx = Math.floor(Math.random() * quotes.length);
    res.status(200).json({ quote: quotes[idx] });
}

module.exports = { getRandomQuote };
