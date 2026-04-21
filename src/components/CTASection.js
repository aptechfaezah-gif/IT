'use client';

import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';
import ScrollReveal from './ScrollReveal';
import './CTASection.css';

export default function CTASection() {
  return (
    <section className="cta-section">
      <div className="cta-bg-effects">
        <div className="cta-orb cta-orb-1" />
        <div className="cta-orb cta-orb-2" />
      </div>
      <div className="container">
        <ScrollReveal>
          <div className="cta-content text-center">
            <h2 className="cta-title">
              Ready to Transform Your <span className="text-gradient">Business?</span>
            </h2>
            <p className="cta-description">
              Let&apos;s discuss how our technology solutions can help you achieve
              your goals. Get a free consultation with our expert team.
            </p>
            <div className="cta-actions">
              <Link href="/contact" className="btn-primary-custom btn-cta">
                Start a Project <FaArrowRight />
              </Link>
              <Link href="/services" className="btn-outline-custom btn-cta-outline">
                Explore Services
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}