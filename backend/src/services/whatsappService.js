'use strict';

const DEFAULT_WHATSAPP_RECIPIENT = '918595023360';
const GRAPH_API_VERSION = 'v21.0';

const isWhatsAppCloudConfigured = () => {
  const token = process.env.WHATSAPP_ACCESS_TOKEN?.trim();
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  return Boolean(token && phoneNumberId && /^\d+$/.test(phoneNumberId));
};

/**
 * Sends an automatic WhatsApp notification via the official WhatsApp Business Cloud API
 * when WHATSAPP_ACCESS_TOKEN and WHATSAPP_PHONE_NUMBER_ID are configured.
 * If credentials are not configured, returns a truthful fallback status without claiming delivery.
 */
const sendEnquiryWhatsAppNotification = async (enquiry) => {
  const token = process.env.WHATSAPP_ACCESS_TOKEN?.trim();
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  const recipient = (process.env.WHATSAPP_RECIPIENT_NUMBER || DEFAULT_WHATSAPP_RECIPIENT)
    .replace(/\D/g, '');

  if (!token || !phoneNumberId) {
    return {
      sent: false,
      mode: 'click_to_chat_fallback',
      reason: 'WhatsApp Business Cloud API credentials are not configured.',
    };
  }

  if (!/^\d+$/.test(phoneNumberId) || !/^\d{10,15}$/.test(recipient)) {
    return {
      sent: false,
      mode: 'click_to_chat_fallback',
      reason: 'Invalid WhatsApp Cloud API phone number ID or recipient number configuration.',
    };
  }

  const endpoint = `https://graph.facebook.com/${GRAPH_API_VERSION}/${phoneNumberId}/messages`;

  const bodyText = [
    'JYOTI ENTERPRISES - New Product Enquiry',
    `Customer: ${enquiry.customerName}`,
    `Company: ${enquiry.companyName}`,
    `Phone: ${enquiry.phoneNumber}`,
    `Email: ${enquiry.email}`,
    `Product: ${enquiry.productName}`,
    `Quantity: ${enquiry.requiredQuantity}`,
    `Message: ${enquiry.message}`,
  ].join('\n');

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: recipient,
        type: 'text',
        text: {
          preview_url: false,
          body: bodyText.slice(0, 4096),
        },
      }),
      signal: controller.signal,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        sent: false,
        mode: 'click_to_chat_fallback',
        reason: data?.error?.message || `WhatsApp Cloud API returned status ${response.status}`,
      };
    }

    return {
      sent: true,
      mode: 'cloud_api',
      messageId: data?.messages?.[0]?.id || null,
    };
  } finally {
    clearTimeout(timeoutId);
  }
};

module.exports = {
  DEFAULT_WHATSAPP_RECIPIENT,
  isWhatsAppCloudConfigured,
  sendEnquiryWhatsAppNotification,
};
