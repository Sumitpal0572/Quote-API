const express = require('express');
const router = express.Router();

const { getRandomQuote } = require('../controllers/quoteController');
const rateLimiter = require('../middleware/rateLimiter');

/**
 * @openapi
 * /api/quote:
 *   get:
 *     summary: Get a random inspirational quote
 *     description: Returns a random quote. Rate limited to 5 requests per minute per IP.
 *     responses:
 *       200:
 *         description: A random quote
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 quote:
 *                   type: string
 *                   example: "The only way to do great work is to love what you do. - Steve Jobs"
 *       429:
 *         description: Too Many Requests
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Rate limit exceeded. Try again in 42 seconds."
 */
router.get(
    '/quote',
    rateLimiter({ limit: 5, windowMs: 60_000 }), // default requirement
    getRandomQuote
);

// Example of custom per-endpoint limit (Bonus):
// router.get('/slow-endpoint', rateLimiter({ limit: 2, windowMs: 60_000 }), handler);

module.exports = router;
