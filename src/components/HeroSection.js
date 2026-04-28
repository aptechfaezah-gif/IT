'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaArrowRight, FaPlay } from 'react-icons/fa';
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero-section">
      {/* Animated Background */}
      <div className="hero-bg">
        <div className="hero-gradient-orb orb-1" />
        <div className="hero-gradient-orb orb-2" />
        <div className="hero-gradient-orb orb-3" />
        <div className="hero-grid" />
      </div>

      <div className="container">
        <div className="row align-items-center min-vh-100">
          <div className="col-lg-7">
            <motion.div
              className="hero-content"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div
                className="hero-badge"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                🚀 Trusted by 500+ Companies Worldwide
              </motion.div>

              <h1 className="hero-title hero-title-kicker">
                Streamline Your Business Operations with Cutting-Edge ERP and IT Solutions.
              </h1>

              <h1 className="hero-title hero-title-main">
                Your Trusted Partner for Web,{' '}
                <span className="hero-highlight">Mobile,Cloud and ERP Solutions</span>
              </h1>

              <p className="hero-description">
                Your trusted ERP and IT solution provider delivering custom software solutions integrated for seamless
                business process management. As the best Software service provider company we specialize in scalable ERP
                systems, cloud-based ERP solutions, and AI-driven business intelligence tools to empower your
                organization. Boost productivity, optimize operations, and make data-driven decisions with Jarries—your
                partner in digital transformation and sustainable business growth.
              </p>

              <div className="hero-actions">
                <Link href="/contact" className="btn-primary-custom btn-hero">
                  Start Your Project <FaArrowRight />
                </Link>
                <Link href="/portfolio" className="btn-outline-hero">
                  <span className="play-icon">
                    <FaPlay />
                  </span>
                  View Our Work
                </Link>
              </div>

              <div className="hero-stats">
                <div className="hero-stat">
                  <span className="hero-stat-number">500+</span>
                  <span className="hero-stat-label">Projects Delivered</span>
                </div>
                <div className="hero-stat-divider" />
                <div className="hero-stat">
                  <span className="hero-stat-number">98%</span>
                  <span className="hero-stat-label">Client Satisfaction</span>
                </div>
                <div className="hero-stat-divider" />
                <div className="hero-stat">
                  <span className="hero-stat-number">12+</span>
                  <span className="hero-stat-label">Years Experience</span>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="col-lg-5">
            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <div className="hero-code-window">
                <div className="window-header">
                  <div className="window-dots">
                    <span className="dot red" />
                    <span className="dot yellow" />
                    <span className="dot green" />
                  </div>
                  <span className="window-title">jarriessoftware.dev</span>
                </div>
                <div className="window-body">
                  <pre className="code-block">
                    <code>
                      <span className="code-keyword">const</span>{' '}
                      <span className="code-var">solution</span> ={' '}
                      <span className="code-keyword">await</span>{' '}
                      <span className="code-func">JarriesITSoftwareCompany</span>
                      <span className="code-punc">.</span>
                      <span className="code-func">build</span>
                      <span className="code-punc">{'({'}</span>
                      {'\n'}
                      {'  '}
                      <span className="code-prop">innovation</span>
                      <span className="code-punc">:</span>{' '}
                      <span className="code-string">true</span>
                      <span className="code-punc">,</span>
                      {'\n'}
                      {'  '}
                      <span className="code-prop">scalability</span>
                      <span className="code-punc">:</span>{' '}
                      <span className="code-string">&quot;infinite&quot;</span>
                      <span className="code-punc">,</span>
                      {'\n'}
                      {'  '}
                      <span className="code-prop">quality</span>
                      <span className="code-punc">:</span>{' '}
                      <span className="code-string">&quot;premium&quot;</span>
                      <span className="code-punc">,</span>
                      {'\n'}
                      {'  '}
                      <span className="code-prop">delivery</span>
                      <span className="code-punc">:</span>{' '}
                      <span className="code-string">&quot;on-time&quot;</span>
                      {'\n'}
                      <span className="code-punc">{'});'}</span>
                      {'\n\n'}
                      <span className="code-comment">
                        {'// Result: Your business, transformed ✨'}
                      </span>
                    </code>
                  </pre>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                className="floating-badge badge-react"
                animate={{ y: [-10, 10, -10] }}
                transition={{ repeat: Infinity, duration: 3 }}
              >
                ⚛️ React
              </motion.div>
              <motion.div
                className="floating-badge badge-node"
                animate={{ y: [10, -10, 10] }}
                transition={{ repeat: Infinity, duration: 3.5 }}
              >
                🟢 Node.js
              </motion.div>
              <motion.div
                className="floating-badge badge-cloud"
                animate={{ y: [-5, 15, -5] }}
                transition={{ repeat: Infinity, duration: 4 }}
              >
                ☁️ Cloud
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}