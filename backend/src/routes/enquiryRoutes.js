'use strict';

const express = require('express');
const { body } = require('express-validator');
const { submitEnquiry } = require('../controllers/enquiryController');
const { formSubmissionLimiter } = require('../middleware/rateLimitMiddleware');

const router = express.Router();

const enquiryValidationRules = [
  body('customerName')
    .isString()
    .withMessage('Customer name must be a text string')
    .trim()
    .notEmpty()
    .withMessage('Customer name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Customer name must be between 2 and 100 characters')
    .escape(),

  body('companyName')
    .isString()
    .withMessage('Company name must be a text string')
    .trim()
    .notEmpty()
    .withMessage('Company name is required')
    .isLength({ min: 2, max: 150 })
    .withMessage('Company name must be between 2 and 150 characters')
    .escape(),

  body('phoneNumber')
    .isString()
    .withMessage('Phone number must be a text string')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required')
    .matches(/^[+\d\s()-]{7,20}$/)
    .withMessage('Please provide a valid phone number (7 to 20 digits/characters)'),

  body('email')
    .isString()
    .withMessage('Email must be a text string')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .isLength({ max: 150 })
    .withMessage('Email cannot exceed 150 characters')
    .normalizeEmail(),

  body('productName')
    .isString()
    .withMessage('Product name must be a text string')
    .trim()
    .notEmpty()
    .withMessage('Product name is required')
    .isLength({ min: 2, max: 200 })
    .withMessage('Product name must be between 2 and 200 characters')
    .escape(),

  body('requiredQuantity')
    .custom((value) => {
      if (typeof value !== 'string' && typeof value !== 'number') {
        throw new Error('Required quantity must be a string or number');
      }
      const normalized = String(value).trim();
      if (normalized.length < 1 || normalized.length > 100) {
        throw new Error('Required quantity must be between 1 and 100 characters');
      }
      return true;
    })
    .customSanitizer((value) => String(value).trim())
    .escape(),

  body('message')
    .isString()
    .withMessage('Message must be a text string')
    .trim()
    .notEmpty()
    .withMessage('Message is required')
    .isLength({ min: 5, max: 2000 })
    .withMessage('Message must be between 5 and 2000 characters')
    .escape(),
];

router.post('/', formSubmissionLimiter, enquiryValidationRules, submitEnquiry);

module.exports = router;
