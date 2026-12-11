import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { getWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { submitContactForm } from '../services/api';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

const PHONE_REGEX = /^[+\d\s()-]{7,20}$/;
const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const lastSubmissionRef = useRef('');

  const whatsappHref = getWhatsAppUrl();

  const validateClient = (values) => {
    const errors = {};
    if (values.name.trim().length < 2) {
      errors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(values.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!PHONE_REGEX.test(values.phone.trim())) {
      errors.phone = 'Please enter a valid phone number (7 to 20 digits).';
    }
    if (values.subject.trim().length < 2) {
      errors.subject = 'Please enter a subject.';
    }
    if (values.message.trim().length < 5) {
      errors.message = 'Please enter a brief message (at least 5 characters).';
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
    setStatus({ type: 'idle', message: '' });

    const clientErrors = validateClient(formData);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    const signature = JSON.stringify(payload).toLowerCase();
    if (lastSubmissionRef.current === signature) {
      setStatus({
        type: 'error',
        message: 'We have already received this message. Please modify your enquiry before sending again.',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await submitContactForm(payload);
      lastSubmissionRef.current = signature;
      setStatus({
        type: 'success',
        message: response?.message || 'Your contact message has been submitted successfully.',
      });
      setFormData(INITIAL_FORM);
      setFieldErrors({});
    } catch (err) {
      setFieldErrors(err.fieldErrors || {});
      setStatus({
        type: 'error',
        message: err.message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-brand-orange uppercase">
            Contact Us
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-charcoal sm:text-4xl text-balance">
            Discuss Your Machining or Tool Room Requirements
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Reach JYOTI ENTERPRISES directly by phone, WhatsApp, or send your specifications using
            the contact form below.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Details, Quick Actions & Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="font-display text-xl font-bold text-charcoal">
                {siteConfig.companyName}
              </h3>

              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                    Mobile Numbers
                  </dt>
                  <dd className="mt-1.5 flex flex-col gap-1.5 font-mono text-base font-semibold text-brand-blue tabular-nums">
                    {siteConfig.phones.map((phone) => (
                      <a
                        key={phone.raw}
                        href={phone.href}
                        className="inline-flex items-center gap-2 hover:text-brand-orange transition-colors w-fit"
                      >
                        <Phone className="h-4 w-4 text-brand-orange" aria-hidden="true" />
                        {phone.raw}
                      </a>
                    ))}
                  </dd>
                </div>

                <div className="border-t border-slate-200 pt-4">
                  <dt className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                    WhatsApp
                  </dt>
                  <dd className="mt-1.5 font-mono text-base font-semibold text-emerald-700 tabular-nums">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 hover:text-emerald-800 transition-colors w-fit"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      {siteConfig.whatsappDisplay}
                    </a>
                  </dd>
                </div>

                <div className="border-t border-slate-200 pt-4">
                  <dt className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                    Email
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-brand-blue">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="inline-flex items-center gap-2 hover:text-brand-orange transition-colors w-fit"
                    >
                      <Mail className="h-4 w-4 text-brand-orange" aria-hidden="true" />
                      {siteConfig.email}
                    </a>
                  </dd>
                </div>

                <div className="border-t border-slate-200 pt-4">
                  <dt className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                    GSTIN
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-charcoal tabular-nums">
                    {siteConfig.gstin}
                  </dd>
                </div>

                <div className="border-t border-slate-200 pt-4">
                  <dt className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                    Location &amp; Address
                  </dt>
                  <dd className="mt-1 text-slate-700">
                    <p className="font-semibold text-charcoal">
                      {siteConfig.state}, {siteConfig.country}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {siteConfig.address || siteConfig.addressNotice}
                    </p>
                  </dd>
                </div>
              </dl>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <a
                  href={siteConfig.phones[0].href}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-brand-blue px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call Now
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>

            {/* Configurable Google Maps Placeholder */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <div className="relative flex min-h-[210px] flex-col items-center justify-center p-6 text-center industrial-grid-pattern">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-blue text-white shadow-sm">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-3 font-display text-base font-bold text-charcoal">
                  {siteConfig.companyName} · {siteConfig.state}, {siteConfig.country}
                </p>
                <p className="mt-1 max-w-xs text-xs leading-relaxed text-slate-600">
                  {siteConfig.address
                    ? siteConfig.address
                    : 'Google Maps pin will be linked once the final workshop street address is confirmed.'}
                </p>
                {siteConfig.googleMapsUrl && (
                  <a
                    href={siteConfig.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-10 items-center gap-1.5 rounded-md border border-brand-blue bg-white px-4 py-2 text-xs font-semibold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white"
                  >
                    Open in Google Maps
                  </a>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-xl font-bold text-charcoal">
              Send a Contact Message
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              All fields are required. We respond promptly to industrial and tool room enquiries.
            </p>

            {status.type !== 'idle' && (
              <div
                role="status"
                className={`mt-5 flex items-start gap-3 rounded-lg border p-4 text-sm ${
                  status.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-charcoal">
                    Full Name <span className="text-brand-orange">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-charcoal placeholder:text-slate-400 focus:border-brand-blue focus:outline-2 focus:outline-brand-blue/20"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1 text-xs text-red-600">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-charcoal">
                    Email Address <span className="text-brand-orange">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-charcoal placeholder:text-slate-400 focus:border-brand-blue focus:outline-2 focus:outline-brand-blue/20"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-charcoal">
                    Phone Number <span className="text-brand-orange">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98XXXXXXXX"
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-charcoal placeholder:text-slate-400 focus:border-brand-blue focus:outline-2 focus:outline-brand-blue/20"
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1 text-xs text-red-600">{fieldErrors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-charcoal"
                  >
                    Subject <span className="text-brand-orange">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g., Tool Room Job Work Enquiry"
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-charcoal placeholder:text-slate-400 focus:border-brand-blue focus:outline-2 focus:outline-brand-blue/20"
                  />
                  {fieldErrors.subject && (
                    <p className="mt-1 text-xs text-red-600">{fieldErrors.subject}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-charcoal"
                >
                  Message <span className="text-brand-orange">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share details about your machining requirement, material, or schedule..."
                  className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-charcoal placeholder:text-slate-400 focus:border-brand-blue focus:outline-2 focus:outline-brand-blue/20"
                />
                {fieldErrors.message && (
                  <p className="mt-1 text-xs text-red-600">{fieldErrors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-brand-orange px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-brand-orange-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Submitting Message...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
          {/* Google Maps Section */}
          <div className="mt-8 text-center">
            <h3 className="font-display text-xl font-bold text-charcoal uppercase tracking-wider mb-4">Find Our Location</h3>
          </div>
        </section>
  );
}
