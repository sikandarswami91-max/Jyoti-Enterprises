'use strict';

const { validationResult, matchedData } = require('express-validator');
const Contact = require('../models/Contact');
const { sendContactEmail } = require('../services/emailService');
const {
  computeSubmissionHash,
  acquireInFlightLock,
  releaseInFlightLock,
  hasRecentDuplicate,
} = require('../utils/duplicateGuard');

/**
 * @desc    Submit a contact form message, store in MongoDB, and notify company inbox
 * @route   POST /api/contact
 * @access  Public
 */
const submitContact = async (req, res, next) => {
  let submissionHash = null;
  let lockAcquired = false;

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

    const { name, email, phone, subject, message } = matchedData(req, {
      locations: ['body'],
    });

    submissionHash = computeSubmissionHash('contact', [name, email, phone, subject, message]);

    lockAcquired = acquireInFlightLock(submissionHash);
    if (!lockAcquired) {
      return res.status(409).json({
        success: false,
        message: 'Your message is already being processed. Please wait a moment.',
      });
    }

    const isDuplicate = await hasRecentDuplicate(Contact, submissionHash);
    if (isDuplicate) {
      return res.status(409).json({
        success: false,
        message: 'Duplicate message detected. We have already received your contact request.',
      });
    }

    const contact = await Contact.create({
      name,
      email,
      phone,
      subject,
      message,
      submissionHash,
    });

    let emailSent = false;
    try {
      const emailStatus = await sendContactEmail(contact);
      emailSent = Boolean(emailStatus.sent);
      if (!emailSent && emailStatus.reason) {
        console.warn('Contact email skipped:', emailStatus.reason);
      }
    } catch (emailErr) {
      console.error('Contact email notification failed:', emailErr.message);
    }

    return res.status(201).json({
      success: true,
      message: 'Your contact message has been submitted successfully',
      data: {
        id: contact._id,
        createdAt: contact.createdAt,
        notifications: {
          emailSent,
        },
      },
    });
  } catch (error) {
    return next(error);
  } finally {
    if (lockAcquired && submissionHash) {
      releaseInFlightLock(submissionHash);
    }
  }
};

module.exports = {
  submitContact,
};
