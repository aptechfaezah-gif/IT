'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaCheck } from 'react-icons/fa';
import './ContactForm.css';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    budget: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Name is required';
    if (!formData.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Invalid email address';
    if (!formData.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    // Simulate submission
    setSubmitted(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  if (submitted) {
    return (
      <motion.div
        className="form-success"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="success-icon">
          <FaCheck />
        </div>
        <h3>Thank You!</h3>
        <p>Your message has been sent successfully. We&apos;ll get back to you within 24 hours.</p>
        <button
          className="btn-primary-custom"
          onClick={() => {
            setSubmitted(false);
            setFormData({ name: '', email: '', phone: '', company: '', service: '', budget: '', message: '' });
          }}
        >
          Send Another Message
        </button>
      </motion.div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="row">
        <div className="col-md-6">
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input
              type="text"
              name="name"
              className={`form-input ${errors.name ? 'error' : ''}`}
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label className="form-label">Email Address *</label>
            <input
              type="email"
              name="email"
              className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="john@company.com"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input
              type="tel"
              name="phone"
              className="form-input"
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label className="form-label">Company Name</label>
            <input
              type="text"
              name="company"
              className="form-input"
              placeholder="Your Company"
              value={formData.company}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label className="form-label">Service Interested In</label>
            <select
              name="service"
              className="form-input"
              value={formData.service}
              onChange={handleChange}
            >
              <option value="">Select a Service</option>
              <option value="web-development">Web Development</option>
              <option value="mobile-app">Mobile App Development</option>
              <option value="software">Software Development</option>
              <option value="erp">ERP Solutions</option>
              <option value="ui-ux">UI/UX Design</option>
              <option value="seo">SEO & Digital Marketing</option>
              <option value="consulting">IT Consulting</option>
            </select>
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <label className="form-label">Estimated Budget</label>
            <select
              name="budget"
              className="form-input"
              value={formData.budget}
              onChange={handleChange}
            >
              <option value="">Select Budget Range</option>
              <option value="pkr-50k-150k">PKR 50,000 - 150,000</option>
              <option value="pkr-150k-300k">PKR 150,000 - 300,000</option>
              <option value="pkr-300k-500k">PKR 300,000 - 500,000</option>
              <option value="pkr-500k-1m">PKR 500,000 - 1,000,000</option>
              <option value="pkr-1m+">PKR 1,000,000+</option>
            </select>
          </div>
        </div>
        <div className="col-12">
          <div className="form-group">
            <label className="form-label">Project Details *</label>
            <textarea
              name="message"
              className={`form-input form-textarea ${errors.message ? 'error' : ''}`}
              placeholder="Tell us about your project, goals, and timeline..."
              rows={5}
              value={formData.message}
              onChange={handleChange}
            />
            {errors.message && <span className="form-error">{errors.message}</span>}
          </div>
        </div>
        <div className="col-12">
          <button type="submit" className="btn-primary-custom btn-submit">
            <FaPaperPlane /> Send Message
          </button>
        </div>
        <div className="col-12">
          <div className="contactForm-whatsappLine">
            <span>Would you like to start a project with us?</span>{' '}
            <a
              className="contactForm-whatsappLink"
              href="https://api.whatsapp.com/send?phone=922134492242&text=Hi%20Jarries%20IT%2C%20I%20want%20to%20start%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
            >
              +92 21 34492242
            </a>
          </div>
        </div>
      </div>
    </form>
  );
}