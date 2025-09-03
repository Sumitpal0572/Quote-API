const express = require('express');
const request = require('supertest');
const rateLimiter = require('../src/middleware/rateLimiter');

function buildTestApp({ limit = 2, windowMs = 1000 } = {}) {
    const app = express();
    app.set('trust proxy', true);
    app.get('/test', rateLimiter({ limit, windowMs }), (_req, res) => res.json({ ok: true }));
    return app;
}

describe('rateLimiter middleware', () => {
    test('allows requests under the limit', async () => {
        const app = buildTestApp({ limit: 2, windowMs: 1000 });
        const agent = request(app);

        const r1 = await agent.get('/test').set('X-Forwarded-For', '1.2.3.4');
        expect(r1.statusCode).toBe(200);

        const r2 = await agent.get('/test').set('X-Forwarded-For', '1.2.3.4');
        expect(r2.statusCode).toBe(200);
    });

    test('blocks requests over the limit with 429', async () => {
        const app = buildTestApp({ limit: 2, windowMs: 1000 });
        const agent = request(app);

        await agent.get('/test').set('X-Forwarded-For', '5.6.7.8');
        await agent.get('/test').set('X-Forwarded-For', '5.6.7.8');

        const r3 = await agent.get('/test').set('X-Forwarded-For', '5.6.7.8');
        expect(r3.statusCode).toBe(429);
        expect(r3.body.error).toMatch(/Rate limit exceeded/);
    });
});
