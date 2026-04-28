'use client';

import { useState } from 'react';
import SectionHeading from '@/components/SectionHeading';
import PortfolioCard from '@/components/PortfolioCard';
import CTASection from '@/components/CTASection';
import ScrollReveal from '@/components/ScrollReveal';
import PageTransition from '@/components/PageTransition';
import portfolio from '@/data/portfolio';

const categories = ['All', ...new Set(portfolio.map((p) => p.category))];

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered =
    activeFilter === 'All'
      ? portfolio
      : portfolio.filter((p) => p.category === activeFilter);

  return (
    <PageTransition>
      {/* Header */}
      <section
        style={{
          background: 'var(--gradient-hero)',
          padding: '160px 0 80px',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <ScrollReveal>
            <span className="badge-custom" style={{ background: 'rgba(79,70,229,0.2)' }}>
              Our Work
            </span>
            <h1 className="heading-rajdhani" style={{ color: '#fff', marginTop: '16px' }}>
              Portfolio
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
              Explore our portfolio of successful projects that have helped businesses
              achieve their technology goals.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Portfolio */}
      <section className="section-padding">
        <div className="container">
          {/* Filters */}
          <ScrollReveal>
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '8px',
                marginBottom: '48px',
                flexWrap: 'wrap',
              }}
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  style={{
                    padding: '10px 24px',
                    borderRadius: '50px',
                    border: '1px solid',
                    borderColor: activeFilter === cat ? 'var(--primary)' : 'var(--border-light)',
                    background: activeFilter === cat ? 'var(--primary)' : 'transparent',
                    color: activeFilter === cat ? '#fff' : 'var(--text-secondary)',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    fontFamily: 'Rajdhani, var(--font-heading)',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </ScrollReveal>

          <div className="row g-4">
            {filtered.map((project, i) => (
              <div key={project.id} className="col-md-6 col-lg-4">
                <PortfolioCard project={project} index={i} />
              </div>
            ))}
          </div>

          {/* Results Section */}
          {filtered.length > 0 && (
            <div style={{ marginTop: '80px' }}>
              <SectionHeading
                badge="Results That Matter"
                title="Delivering Measurable Impact"
                titleClassName="section-title-rajdhani"
                description="Every project we undertake is measured by the real business impact it creates for our clients."
              />
              <div className="row g-4">
                {filtered.slice(0, 3).map((project, i) => (
                  <div key={project.id} className="col-md-4">
                    <ScrollReveal animation="fadeUp" delay={i * 0.1}>
                      <div
                        style={{
                          background: 'var(--bg-secondary)',
                          border: '1px solid var(--border-light)',
                          borderRadius: 'var(--radius-lg)',
                          padding: '30px',
                        }}
                      >
                        <h4 className="heading-rajdhani" style={{ fontSize: '1.2rem', marginBottom: '16px' }}>
                          {project.title}
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          {project.results.map((result, j) => (
                            <div
                              key={j}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                fontSize: '0.9rem',
                                color: 'var(--text-secondary)',
                              }}
                            >
                              <span style={{ color: '#10b981' }}>✓</span>
                              {result}
                            </div>
                          ))}
                        </div>
                      </div>
                    </ScrollReveal>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </PageTransition>
  );
}