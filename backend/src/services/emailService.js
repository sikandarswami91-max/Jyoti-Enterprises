'use strict';

const nodemailer = require('nodemailer');

const COMPANY_EMAIL = 'cp94150@gmail.com';

const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const sanitizeHeader = (value) => String(value ?? '').replace(/[\r\n]+/g, ' ').trim();

const isEmailConfigured = () =>
  Boolean(process.env.EMAIL_USER?.trim() && process.env.EMAIL_PASS?.trim());

const createTransporter = () => {
  const user = process.env.EMAIL_USER?.trim();
  const pass = process.env.EMAIL_PASS?.trim();

  if (!user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user,
      pass,
    },
    // Connection timeouts - prevent hanging on invalid credentials
    timeout: 30000,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
  });
};

/**
 * Verifies Gmail SMTP connectivity when credentials are present.
 */
const verifyEmailTransport = async () => {
  const transporter = createTransporter();
  if (!transporter) {
    return { configured: false, verified: false };
  }

  await transporter.verify();
  return { configured: true, verified: true };
};

/**
 * Sends a product enquiry notification strictly to the company inbox (cp94150@gmail.com).
 * Never sends confirmation emails or OTPs to customers.
 */
const sendEnquiryEmail = async (enquiry) => {
  const transporter = createTransporter();
  if (!transporter) {
    return {
      sent: false,
      configured: false,
      reason: 'Gmail SMTP credentials (EMAIL_USER / EMAIL_PASS) are not configured.',
    };
  }

  const fromAddress = process.env.EMAIL_USER.trim();
  const toAddress = process.env.EMAIL_TO?.trim() || COMPANY_EMAIL;
  const submittedAt = new Date(enquiry.createdAt || Date.now()).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const subject = sanitizeHeader(
    `New Product Enquiry: ${enquiry.productName} (${enquiry.companyName})`
  );

  const text = [
    'JYOTI ENTERPRISES - New Product / Job Work Enquiry',
    '--------------------------------------------------',
    `Enquiry ID       : ${enquiry._id}`,
    `Submitted At     : ${submittedAt} IST`,
    `Customer Name    : ${enquiry.customerName}`,
    `Company Name     : ${enquiry.companyName}`,
    `Email            : ${enquiry.email}`,
    `Phone Number     : ${enquiry.phoneNumber}`,
    `Product Name     : ${enquiry.productName}`,
    `Required Quantity: ${enquiry.requiredQuantity}`,
    '',
    'Message / Specifications:',
    enquiry.message,
  ].join('\n');

  const html = `
    <div style="font-family: Arial, Helvetica, sans-serif; color: #181d23; max-width: 640px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
      <div style="background-color: #0f3d73; color: #ffffff; padding: 20px 24px;">
        <h2 style="margin: 0; font-size: 18px;">JYOTI ENTERPRISES — New Product Enquiry</h2>
        <p style="margin: 6px 0 0; font-size: 12px; color: #cbd5e1;">Received on ${escapeHtml(submittedAt)} IST · Ref: ${escapeHtml(enquiry._id)}</p>
      </div>
      <div style="padding: 24px; background-color: #ffffff;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; color: #64748b; width: 170px; border-bottom: 1px solid #f1f5f9;"><strong>Customer Name</strong></td>
            <td style="padding: 8px 0; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${escapeHtml(enquiry.customerName)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; border-bottom: 1px solid #f1f5f9;"><strong>Company Name</strong></td>
            <td style="padding: 8px 0; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${escapeHtml(enquiry.companyName)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; border-bottom: 1px solid #f1f5f9;"><strong>Email</strong></td>
            <td style="padding: 8px 0; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${escapeHtml(enquiry.email)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; border-bottom: 1px solid #f1f5f9;"><strong>Phone Number</strong></td>
            <td style="padding: 8px 0; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${escapeHtml(enquiry.phoneNumber)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; border-bottom: 1px solid #f1f5f9;"><strong>Product Name</strong></td>
            <td style="padding: 8px 0; color: #0f3d73; font-weight: bold; border-bottom: 1px solid #f1f5f9;">${escapeHtml(enquiry.productName)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; border-bottom: 1px solid #f1f5f9;"><strong>Required Quantity</strong></td>
            <td style="padding: 8px 0; color: #ea580c; font-weight: bold; border-bottom: 1px solid #f1f5f9;">${escapeHtml(enquiry.requiredQuantity)}</td>
          </tr>
        </table>
        <div style="margin-top: 20px; padding: 14px; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px;">
          <p style="margin: 0 0 6px; font-size: 12px; text-transform: uppercase; color: #64748b; font-weight: bold;">Customer Message / Specifications</p>
          <p style="margin: 0; font-size: 14px; line-height: 1.5; white-space: pre-wrap;">${escapeHtml(enquiry.message)}</p>
        </div>
      </div>
    </div>
  `;

  const info = await transporter.sendMail({
    from: `"JYOTI ENTERPRISES Website" <${fromAddress}>`,
    to: toAddress,
    replyTo: sanitizeHeader(enquiry.email),
    subject,
    text,
    html,
  });

  return {
    sent: true,
    configured: true,
    messageId: info.messageId,
  };
};

/**
 * Sends a contact form notification strictly to the company inbox (cp94150@gmail.com).
 */
const sendContactEmail = async (contact) => {
  const transporter = createTransporter();
  if (!transporter) {
    return {
      sent: false,
      configured: false,
      reason: 'Gmail SMTP credentials (EMAIL_USER / EMAIL_PASS) are not configured.',
    };
  }

  const fromAddress = process.env.EMAIL_USER.trim();
  const toAddress = process.env.EMAIL_TO?.trim() || COMPANY_EMAIL;
  const submittedAt = new Date(contact.createdAt || Date.now()).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const subject = sanitizeHeader(`New Contact Message: ${contact.subject} (${contact.name})`);

  const text = [
    'JYOTI ENTERPRISES - New Contact Form Message',
    '--------------------------------------------',
    `Contact ID  : ${contact._id}`,
    `Submitted At: ${submittedAt} IST`,
    `Name        : ${contact.name}`,
    `Email       : ${contact.email}`,
    `Phone       : ${contact.phone}`,
    `Subject     : ${contact.subject}`,
    '',
    'Message:',
    contact.message,
  ].join('\n');

  const html = `
    <div style="font-family: Arial, Helvetica, sans-serif; color: #181d23; max-width: 640px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
      <div style="background-color: #0f3d73; color: #ffffff; padding: 20px 24px;">
        <h2 style="margin: 0; font-size: 18px;">JYOTI ENTERPRISES — New Contact Message</h2>
        <p style="margin: 6px 0 0; font-size: 12px; color: #cbd5e1;">Received on ${escapeHtml(submittedAt)} IST · Ref: ${escapeHtml(contact._id)}</p>
      </div>
      <div style="padding: 24px; background-color: #ffffff;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; color: #64748b; width: 150px; border-bottom: 1px solid #f1f5f9;"><strong>Name</strong></td>
            <td style="padding: 8px 0; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${escapeHtml(contact.name)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; border-bottom: 1px solid #f1f5f9;"><strong>Email</strong></td>
            <td style="padding: 8px 0; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${escapeHtml(contact.email)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; border-bottom: 1px solid #f1f5f9;"><strong>Phone</strong></td>
            <td style="padding: 8px 0; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${escapeHtml(contact.phone)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; border-bottom: 1px solid #f1f5f9;"><strong>Subject</strong></td>
            <td style="padding: 8px 0; color: #0f3d73; font-weight: bold; border-bottom: 1px solid #f1f5f9;">${escapeHtml(contact.subject)}</td>
          </tr>
        </table>
        <div style="margin-top: 20px; padding: 14px; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px;">
          <p style="margin: 0 0 6px; font-size: 12px; text-transform: uppercase; color: #64748b; font-weight: bold;">Message</p>
          <p style="margin: 0; font-size: 14px; line-height: 1.5; white-space: pre-wrap;">${escapeHtml(contact.message)}</p>
        </div>
      </div>
    </div>
  `;

  const info = await transporter.sendMail({
    from: `"JYOTI ENTERPRISES Website" <${fromAddress}>`,
    to: toAddress,
    replyTo: sanitizeHeader(contact.email),
    subject,
    text,
    html,
  });

  return {
    sent: true,
    configured: true,
    messageId: info.messageId,
  };
};

module.exports = {
  COMPANY_EMAIL,
  isEmailConfigured,
  verifyEmailTransport,
  sendEnquiryEmail,
  sendContactEmail,
};
