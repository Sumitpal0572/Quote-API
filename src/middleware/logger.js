const getClientIp = require('../utils/getClientIp');

module.exports = function logger(req, res, next) {
    const start = Date.now();
    const ip = getClientIp(req);

    res.on('finish', () => {
        const ms = Date.now() - start;
        const logLine = JSON.stringify({
            time: new Date().toISOString(),
            ip,
            method: req.method,
            path: req.originalUrl,
            status: res.statusCode,
            responseTimeMs: ms
        });
        console.log(logLine);
    });

    next();
};
