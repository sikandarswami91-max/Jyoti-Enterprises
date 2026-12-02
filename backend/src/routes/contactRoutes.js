'use strict';

const express = require('express');
const { body } = require('express-validator');
const { submitContact } = require('../controllers/contactController');
const { formSubmissionLimiter } = require('../middleware/rateLimitMiddleware');

const router = express.Router();

const contactValidationRules = [
  body('name')
    .isString()
    .withMessage('Name must be a text string')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters')
    .escape(),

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

  body('phone')
    .isString()
    .withMessage('Phone number must be a text string')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required')
    .matches(/^[+\d\s()-]{7,20}$/)
    .withMessage('Please provide a valid phone number (7 to 20 digits/characters)'),

  body('subject')
    .isString()
    .withMessage('Subject must be a text string')
    .trim()
    .notEmpty()
    .withMessage('Subject is required')
    .isLength({ min: 2, max: 200 })
    .withMessage('Subject must be between 2 and 200 characters')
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

router.post('/', formSubmissionLimiter, contactValidationRules, submitContact);

module.exports = router;
