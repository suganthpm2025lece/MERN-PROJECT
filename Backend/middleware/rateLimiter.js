
const { rateLimit } = require('express-rate-limit');

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes

    limit: 20, // Maximum 20 requests

    standardHeaders: 'draft-8',

    legacyHeaders: false,

    message: {
        success: false,
        message: 'Too many requests. Please try again after 15 minutes.'
    }
});

module.exports = limiter;
