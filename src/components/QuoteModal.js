'use client';

import { useEffect, useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import './QuoteModal.css';

export default function QuoteModal({ open, onClose }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    service: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    setDone(false);
    setServerError('');
    setErrors({});
  }, [open]);

  const validate = () => {
    const errs = {};
    if (!formData.firstName.trim()) errs.firstName = 'First name is required';
    if (!formData.lastName.trim()) errs.lastName = 'Last name is required';
    if (!formData.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Invalid email address';
    if (!formData.service) errs.service = 'Please select a service';
    if (!formData.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
    if (serverError) setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setSubmitting(true);
    setServerError('');
    setErrors({});

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setServerError(data?.error || 'Something went wrong. Please try again.');
        setSubmitting(false);
        return;
      }

      setDone(true);
      setSubmitting(false);
    } catch {
      setServerError('Network error. Please try again.');
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div className="quoteModal" role="dialog" aria-modal="true" aria-label="Quote request">
      <button className="quoteModal-backdrop" onClick={onClose} aria-label="Close quote modal" />

      <div className="quoteModal-card" role="document">
        <button className="quoteModal-close" onClick={onClose} aria-label="Close">
          <FaTimes />
        </button>

        <h2 className="quoteModal-title">Quote Request</h2>
        <p className="quoteModal-subtitle">
          Please fill out the form below to request a quote. We will get back to you within 24 hours.
        </p>

        {done ? (
          <div className="quoteModal-success">
            <h3>Thank you!</h3>
            <p>Your quote request has been sent successfully.</p>
            <button className="btn-primary-custom" onClick={onClose}>
              Close
            </button>
          </div>
        ) : (
          <form className="quoteModal-form" onSubmit={handleSubmit} noValidate>
            <div className="quoteModal-row">
              <div className="quoteModal-field">
                <input
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className={`quoteModal-input ${errors.firstName ? 'error' : ''}`}
                  placeholder="First Name"
                />
                {errors.firstName && <div className="quoteModal-error">{errors.firstName}</div>}
              </div>

              <div className="quoteModal-field">
                <input
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className={`quoteModal-input ${errors.lastName ? 'error' : ''}`}
                  placeholder="Last Name"
                />
                {errors.lastName && <div className="quoteModal-error">{errors.lastName}</div>}
              </div>
            </div>

            <div className="quoteModal-field">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`quoteModal-input ${errors.email ? 'error' : ''}`}
                placeholder="Email"
              />
              {errors.email && <div className="quoteModal-error">{errors.email}</div>}
            </div>

            <div className="quoteModal-field">
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className={`quoteModal-input ${errors.service ? 'error' : ''}`}
              >
                <option value="">SELECT SERVICE</option>
                <option value="web-development">Web Development</option>
                <option value="software-development">Software Development</option>
                <option value="graphics-designing">Graphics Designing</option>
                <option value="seo">SEO</option>
                <option value="social-media-marketing">Social Media Marketing</option>
                <option value="it-consulting">IT Consulting</option>
              </select>
              {errors.service && <div className="quoteModal-error">{errors.service}</div>}
            </div>

            <div className="quoteModal-field">
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className={`quoteModal-input quoteModal-textarea ${errors.message ? 'error' : ''}`}
                placeholder="What would you like to quote a request for?"
                rows={5}
              />
              {errors.message && <div className="quoteModal-error">{errors.message}</div>}
            </div>

            {serverError && <div className="quoteModal-serverError">{serverError}</div>}

            <button className="quoteModal-submit" type="submit" disabled={submitting}>
              {submitting ? 'SENDING…' : 'SEND'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

