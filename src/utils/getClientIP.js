module.exports = function getClientIp(req) {
    // Prefer X-Forwarded-For when behind proxy
    const xfwd = req.headers['x-forwarded-for'];
    if (xfwd) {
        // first IP in the list
        return String(xfwd).split(',')[0].trim();
    }
    // Express populates req.ip with trust proxy
    return req.ip || req.connection?.remoteAddress || 'unknown';
};
