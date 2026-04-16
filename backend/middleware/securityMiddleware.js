const rateLimit = require('express-rate-limit');
const helmet = require('helmet');

/**
 * Global Rate Limiter to prevent Brute Force and DDoS
 */
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per `window`
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: 'Too many requests from this IP, please try again after 15 minutes'
  }
});

/**
 * Auth-specific Rate Limiter (Stricter)
 */
const authLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10, // Limit each IP to 10 login/register attempts per hour
  message: {
    message: 'Too many login attempts, please try again after an hour'
  }
});

module.exports = {
  limiter,
  authLimiter,
  helmetGuard: helmet()
};
