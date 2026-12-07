'use strict';

const { validationResult, matchedData } = require('express-validator');
const Enquiry = require('../models/Enquiry');
const { sendEnquiryEmail } = require('../services/emailService');
const { sendEnquiryWhatsAppNotification } = require('../services/whatsappService');
const {
  computeSubmissionHash,
  acquireInFlightLock,
  releaseInFlightLock,
  hasRecentDuplicate,
} = require('../utils/duplicateGuard');

/**
 * @desc    Submit a product enquiry, store in MongoDB, and notify company inbox / WhatsApp Cloud API
 * @route   POST /api/enquiries
 * @access  Public
 */
const submitEnquiry = async (req, res, next) => {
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

    submissionHash = computeSubmissionHash('enquiry', [
      customerName,
      companyName,
      phoneNumber,
      email,
      productName,
      requiredQuantity,
      message,
    ]);

    lockAcquired = acquireInFlightLock(submissionHash);
    if (!lockAcquired) {
      return res.status(409).json({
        success: false,
        message: 'Your enquiry is already being processed. Please wait a moment.',
      });
    }

    const isDuplicate = await hasRecentDuplicate(Enquiry, submissionHash);
    if (isDuplicate) {
      return res.status(409).json({
        success: false,
        message: 'Duplicate enquiry detected. We have already received this enquiry.',
      });
    }

    const enquiry = await Enquiry.create({
      customerName,
      companyName,
      phoneNumber,
      email,
      productName,
      requiredQuantity,
      message,
      submissionHash,
    });

    const [emailResult, whatsappResult] = await Promise.allSettled([
      sendEnquiryEmail(enquiry),
      sendEnquiryWhatsAppNotification(enquiry),
    ]);

    const emailStatus =
      emailResult.status === 'fulfilled'
        ? emailResult.value
        : { sent: false, configured: true };

    if (emailResult.status === 'rejected') {
      console.error('Enquiry email notification failed:', emailResult.reason?.message || emailResult.reason);
    } else if (!emailStatus.sent && emailStatus.reason) {
      console.warn('Enquiry email skipped:', emailStatus.reason);
    }

    const whatsappStatus =
      whatsappResult.status === 'fulfilled'
        ? whatsappResult.value
        : { sent: false, mode: 'click_to_chat_fallback' };

    if (whatsappResult.status === 'rejected') {
      console.error(
        'WhatsApp Cloud API notification failed:',
        whatsappResult.reason?.message || whatsappResult.reason
      );
    }

    return res.status(201).json({
      success: true,
      message: 'Your enquiry has been submitted successfully',
      data: {
        id: enquiry._id,
        createdAt: enquiry.createdAt,
        notifications: {
          emailSent: Boolean(emailStatus.sent),
          whatsapp: {
            sent: Boolean(whatsappStatus.sent),
            mode: whatsappStatus.mode || 'click_to_chat_fallback',
          },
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
  submitEnquiry,
};
