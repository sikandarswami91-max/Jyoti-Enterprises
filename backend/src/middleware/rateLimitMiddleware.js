'use strict';

const rateLimit = require('express-rate-limit');

/**
 * General API rate limiter to prevent abuse across API endpoints.
 */
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again later.',
  },
});

/**
 * Stricter rate limiter for public form submission endpoints
 * (POST /api/contact and POST /api/enquiries).
 */
const formSubmissionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many form submissions from this IP, please try again after 15 minutes.',
  },
});

module.exports = {
  apiLimiter,
  formSubmissionLimiter,
};
