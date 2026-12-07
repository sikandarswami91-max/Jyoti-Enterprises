import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Loader2, MessageSquare, Send, X } from 'lucide-react';
import { getWhatsAppUrl } from '../config/siteConfig';
import { submitProductEnquiry } from '../services/api';

const INITIAL_ENQUIRY = {
  customerName: '',
  companyName: '',
  phoneNumber: '',
  email: '',
  productName: '',
  requiredQuantity: '',
  message: '',
};

const PHONE_REGEX = /^[+\d\s()-]{7,20}$/;
const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

export default function EnquiryModal({ isOpen, initialProductName = '', onClose }) {
  const [formData, setFormData] = useState(INITIAL_ENQUIRY);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '', whatsappFallbackUrl: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const lastSubmissionRef = useRef('');

  useEffect(() => {
    if (isOpen) {
      setFormData({
        ...INITIAL_ENQUIRY,
        productName: initialProductName || '',
      });
      setFieldErrors({});
      setStatus({ type: 'idle', message: '', whatsappFallbackUrl: '' });
    }
  }, [isOpen, initialProductName]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const validateClient = (values) => {
    const errors = {};
    if (values.customerName.trim().length < 2) {
      errors.customerName = 'Customer name must be at least 2 characters.';
    }
    if (values.companyName.trim().length < 2) {
      errors.companyName = 'Company name must be at least 2 characters.';
    }
    if (!PHONE_REGEX.test(values.phoneNumber.trim())) {
      errors.phoneNumber = 'Please enter a valid phone number (7 to 20 digits).';
    }
    if (!EMAIL_REGEX.test(values.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (values.productName.trim().length < 2) {
      errors.productName = 'Please specify the product or job work name.';
    }
    if (!String(values.requiredQuantity).trim()) {
      errors.requiredQuantity = 'Please enter the required quantity.';
    }
    if (values.message.trim().length < 5) {
      errors.message = 'Please enter enquiry details (at least 5 characters).';
    }
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setStatus({ type: 'idle', message: '', whatsappFallbackUrl: '' });

    const clientErrors = validateClient(formData);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    const payload = {
      customerName: formData.customerName.trim(),
      companyName: formData.companyName.trim(),
      phoneNumber: formData.phoneNumber.trim(),
      email: formData.email.trim(),
      productName: formData.productName.trim(),
      requiredQuantity: String(formData.requiredQuantity).trim(),
      message: formData.message.trim(),
    };

    const signature = JSON.stringify(payload).toLowerCase();
    if (lastSubmissionRef.current === signature) {
      setStatus({
        type: 'error',
        message:
          'We have already received this enquiry. Please update your details before submitting again.',
        whatsappFallbackUrl: '',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await submitProductEnquiry(payload);
      lastSubmissionRef.current = signature;

      const whatsappDeliveredAutomatically = Boolean(
        response?.data?.notifications?.whatsapp?.sent
      );
      const whatsappFallbackUrl = whatsappDeliveredAutomatically
        ? ''
        : getWhatsAppUrl(
            `Hello Jyoti Enterprises, I submitted an enquiry for ${payload.productName} (Qty: ${payload.requiredQuantity}). Name: ${payload.customerName}, Company: ${payload.companyName}, Phone: ${payload.phoneNumber}.`
          );

      setStatus({
        type: 'success',
        message: response?.message || 'Your enquiry has been submitted successfully.',
        whatsappFallbackUrl,
      });
      setFieldErrors({});
      setFormData({
        ...INITIAL_ENQUIRY,
        productName: initialProductName || '',
      });
    } catch (err) {
      setFieldErrors(err.fieldErrors || {});
      setStatus({
        type: 'error',
        message: err.message,
        whatsappFallbackUrl: '',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            className="fixed inset-0 bg-charcoal/70 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-brand-orange uppercase">
                  Product &amp; Job Work Enquiry
                </p>
                <h2
                  id="enquiry-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-charcoal"
                >
                  Request a Quotation
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-charcoal cursor-pointer"
                aria-label="Close enquiry modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {status.type !== 'idle' && (
              <div
                role="status"
                className={`mt-5 rounded-lg border p-4 text-sm ${
                  status.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                <div className="flex items-start gap-3">
                  {status.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                  )}
                  <span>{status.message}</span>
                </div>
                {status.type === 'success' && status.whatsappFallbackUrl && (
                  <div className="mt-3 pl-8">
                    <a
                      href={status.whatsappFallbackUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-md bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      Send Copy via WhatsApp
                    </a>
                  </div>
                )}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-customerName"
                    className="block text-sm font-medium text-charcoal"
                  >
                    Customer Name <span className="text-brand-orange">*</span>
                  </label>
                  <input
                    id="enquiry-customerName"
                    name="customerName"
                    type="text"
                    required
                    value={formData.customerName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="mt-1 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-slate-400 focus:border-brand-blue focus:outline-2 focus:outline-brand-blue/20"
                  />
                  {fieldErrors.customerName && (
                    <p className="mt-1 text-xs text-red-600">{fieldErrors.customerName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-companyName"
                    className="block text-sm font-medium text-charcoal"
                  >
                    Company Name <span className="text-brand-orange">*</span>
                  </label>
                  <input
                    id="enquiry-companyName"
                    name="companyName"
                    type="text"
                    required
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="Organization / firm name"
                    className="mt-1 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-slate-400 focus:border-brand-blue focus:outline-2 focus:outline-brand-blue/20"
                  />
                  {fieldErrors.companyName && (
                    <p className="mt-1 text-xs text-red-600">{fieldErrors.companyName}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-phoneNumber"
                    className="block text-sm font-medium text-charcoal"
                  >
                    Phone Number <span className="text-brand-orange">*</span>
                  </label>
                  <input
                    id="enquiry-phoneNumber"
                    name="phoneNumber"
                    type="tel"
                    required
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="+91 98XXXXXXXX"
                    className="mt-1 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-slate-400 focus:border-brand-blue focus:outline-2 focus:outline-brand-blue/20"
                  />
                  {fieldErrors.phoneNumber && (
                    <p className="mt-1 text-xs text-red-600">{fieldErrors.phoneNumber}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="enquiry-email" className="block text-sm font-medium text-charcoal">
                    Email Address <span className="text-brand-orange">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="procurement@company.com"
                    className="mt-1 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-slate-400 focus:border-brand-blue focus:outline-2 focus:outline-brand-blue/20"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-productName"
                    className="block text-sm font-medium text-charcoal"
                  >
                    Product Name <span className="text-brand-orange">*</span>
                  </label>
                  <input
                    id="enquiry-productName"
                    name="productName"
                    type="text"
                    required
                    value={formData.productName}
                    onChange={handleChange}
                    placeholder="e.g., C.I. Ring"
                    className="mt-1 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-slate-400 focus:border-brand-blue focus:outline-2 focus:outline-brand-blue/20"
                  />
                  {fieldErrors.productName && (
                    <p className="mt-1 text-xs text-red-600">{fieldErrors.productName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-requiredQuantity"
                    className="block text-sm font-medium text-charcoal"
                  >
                    Required Quantity <span className="text-brand-orange">*</span>
                  </label>
                  <input
                    id="enquiry-requiredQuantity"
                    name="requiredQuantity"
                    type="text"
                    required
                    value={formData.requiredQuantity}
                    onChange={handleChange}
                    placeholder="e.g., 250 Nos"
                    className="mt-1 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-slate-400 focus:border-brand-blue focus:outline-2 focus:outline-brand-blue/20"
                  />
                  {fieldErrors.requiredQuantity && (
                    <p className="mt-1 text-xs text-red-600">{fieldErrors.requiredQuantity}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="enquiry-message" className="block text-sm font-medium text-charcoal">
                  Specifications / Message <span className="text-brand-orange">*</span>
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={3}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Mention material grade, dimensions, tolerance requirements, or delivery schedule..."
                  className="mt-1 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-slate-400 focus:border-brand-blue focus:outline-2 focus:outline-brand-blue/20"
                />
                {fieldErrors.message && (
                  <p className="mt-1 text-xs text-red-600">{fieldErrors.message}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-11 items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-brand-orange px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Submit Enquiry
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
