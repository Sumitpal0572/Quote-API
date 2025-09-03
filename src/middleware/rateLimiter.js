const getClientIp = require('../utils/getClientIP');

// Simple fixed-window per-IP rate limiter using in-memory Map
// Ensures headers indicate remaining quota and reset time.
function rateLimiter({ limit = 5, windowMs = 60_000 } = {}) {
    // Map<ip, { count: number, resetAt: number }>
    const store = new Map();

    return (req, res, next) => {
        const now = Date.now();
        const ip = getClientIp(req);

        let entry = store.get(ip);

        if (!entry || now > entry.resetAt) {
            entry = { count: 0, resetAt: now + windowMs };
            store.set(ip, entry);
        }

        // Compute remaining and time to reset
        const remaining = Math.max(0, limit - entry.count);
        const retryAfterSec = Math.ceil((entry.resetAt - now) / 1000);

        // Set standard-ish headers
        res.setHeader('X-RateLimit-Limit', String(limit));
        res.setHeader('X-RateLimit-Remaining', String(Math.max(0, remaining - 1)));
        res.setHeader('X-RateLimit-Reset', String(Math.floor(entry.resetAt / 1000)));
        res.setHeader('Retry-After', String(Math.max(0, retryAfterSec)));

        if (entry.count >= limit) {
            return res.status(429).json({
                error: `Rate limit exceeded. Try again in ${retryAfterSec} seconds.`
            });
        }

        entry.count += 1;
        next();
    };
}

module.exports = rateLimiter;
