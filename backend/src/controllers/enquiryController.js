'use strict';

const { validationResult, matchedData } = require('express-validator');
const Enquiry = require('../models/Enquiry');

/**
 * @desc    Submit a product enquiry
 * @route   POST /api/enquiries
 * @access  Public
 */
const submitEnquiry = async (req, res, next) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed. Please check your input fields.',
        errors: errors.array().map((err) => ({
          field: err.path,
          message: err.msg,
        })),
      });
    }

    const {
      customerName,
      companyName,
      phoneNumber,
      email,
      productName,
      requiredQuantity,
      message,
    } = matchedData(req, {
      locations: ['body'],
    });

    const enquiry = await Enquiry.create({
      customerName,
      companyName,
      phoneNumber,
      email,
      productName,
      requiredQuantity,
      message,
    });

    return res.status(201).json({
      success: true,
      message: 'Your enquiry has been submitted successfully',
      data: {
        id: enquiry._id,
        createdAt: enquiry.createdAt,
      },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  submitEnquiry,
};
