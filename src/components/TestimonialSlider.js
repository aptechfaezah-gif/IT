'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaChevronLeft, FaChevronRight, FaQuoteLeft } from 'react-icons/fa';
import testimonials from '@/data/testimonials';
import './TestimonialSlider.css';

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <div className="testimonial-slider">
      <div className="testimonial-slider-inner">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            className="testimonial-slide"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
          >
            <FaQuoteLeft className="testimonial-quote-icon" />
            <p className="testimonial-content">{testimonials[current].content}</p>
            <div className="testimonial-stars">
              {[...Array(testimonials[current].rating)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>
            <div className="testimonial-author">
              <div className="testimonial-author-avatar">
                <img
                  src={testimonials[current].image}
                  alt={testimonials[current].name}
                  className="testimonial-author-image"
                />
              </div>
              <div>
                <h4 className="testimonial-author-name">
                  {testimonials[current].name}
                </h4>
                <span className="testimonial-author-role">
                  {testimonials[current].role}
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="testimonial-controls">
        <button className="testimonial-btn" onClick={prev} aria-label="Previous testimonial">
          <FaChevronLeft />
        </button>
        <div className="testimonial-dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`testimonial-dot ${i === current ? 'active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
        <button className="testimonial-btn" onClick={next} aria-label="Next testimonial">
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
}