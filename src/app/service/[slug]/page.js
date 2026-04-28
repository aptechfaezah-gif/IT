import { notFound } from 'next/navigation';
import Link from 'next/link';
import { FaCheckCircle, FaArrowRight, FaArrowLeft } from 'react-icons/fa';
import services from '@/data/services';
import CTASection from '@/components/CTASection';
import ScrollReveal from '@/components/ScrollReveal';
import PageTransition from '@/components/PageTransition';

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.shortDesc,
    openGraph: {
      title: `${service.title} | Jarries`,
      description: service.shortDesc,
    },
  };
}

export default function ServiceDetailPage({ params }) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) notFound();

  const headerImageBySlug = {
    'web-development': '/images/technologies-we-use.png',
    'mobile-app-development': '/images/mobile-technologies-we-use.png',
    'software-development': '/images/software-technologies-we-use.png',
    'erp-solutions': '/images/erp-technologies-we-use.png',
    'ui-ux-design': '/images/uiux-technologies-we-use.png',
    'seo-digital-marketing': '/images/seo-technologies-we-use.png',
    'graphics-design': '/images/graphics-technologies-we-use.png',
    'it-consulting-and-strategy': '/images/it-consulting-technologies-we-use.png',
  };
  const headerImageSrc = headerImageBySlug[service.slug] || null;

  return (
    <PageTransition>
      <div className="service-detail-page">
      {/* Hero */}
      <section
        style={{
          background: 'var(--gradient-hero)',
          padding: '160px 0 80px',
        }}
      >
        <div className="container">
          <ScrollReveal>
            <Link
              href="/services"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                color: 'rgba(255,255,255,0.6)',
                fontSize: '0.9rem',
                marginBottom: '20px',
                textDecoration: 'none',
              }}
            >
              <FaArrowLeft /> Back to Services
            </Link>
            <h1 style={{ color: '#fff' }}>{service.title}</h1>
            <p
              style={{
                color: 'rgba(255,255,255,0.7)',
                maxWidth: '650px',
                fontSize: '1.15rem',
              }}
            >
              {service.shortDesc}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Details */}
      <section className="section-padding">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-8">
              <ScrollReveal>
                <div
                  style={{
                    background: headerImageSrc ? 'var(--bg-secondary)' : service.color,
                    borderRadius: 'var(--radius-xl)',
                    height: '350px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '40px',
                    border: headerImageSrc ? '1px solid var(--border-light)' : 'none',
                    overflow: 'hidden',
                  }}
                >
                  {headerImageSrc ? (
                    <img
                      src={headerImageSrc}
                      alt={service.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                  ) : (
                    <span
                      style={{
                        fontSize: '5rem',
                        fontWeight: 900,
                        color: 'rgba(255,255,255,0.2)',
                      }}
                    >
                      {service.title.charAt(0)}
                    </span>
                  )}
                </div>

                <h2>Overview</h2>
                {service.description.split('\n\n').map((para, i) => (
                  <p key={i} style={{ lineHeight: 1.8 }}>
                    {para}
                  </p>
                ))}

                <h3 style={{ marginTop: '40px' }}>Key Features</h3>
                <div className="row g-3" style={{ marginTop: '8px' }}>
                  {service.features.map((feature, i) => (
                    <div key={i} className="col-md-6">
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '14px 16px',
                          background: 'var(--bg-secondary)',
                          borderRadius: 'var(--radius-md)',
                          border: '1px solid var(--border-light)',
                        }}
                      >
                        <FaCheckCircle style={{ color: service.color, flexShrink: 0 }} />
                        <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>
                          {feature}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <h3 style={{ marginTop: '40px' }}>Key Benefits</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px' }}>
                  {service.benefits.map((benefit, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        fontSize: '1rem',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <FaCheckCircle style={{ color: '#10b981', flexShrink: 0 }} />
                      {benefit}
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4">
              <ScrollReveal animation="fadeRight" delay={0.2}>
                <div
                  style={{
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--border-light)',
                    borderRadius: 'var(--radius-xl)',
                    padding: '32px',
                    position: 'sticky',
                    top: '100px',
                  }}
                >
                  <h4 style={{ marginBottom: '20px' }}>Technologies We Use</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '32px' }}>
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        style={{
                          padding: '6px 14px',
                          background: `${service.color}15`,
                          color: service.color,
                          borderRadius: '50px',
                          fontSize: '0.85rem',
                          fontWeight: 600,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <h4 style={{ marginBottom: '16px' }}>Ready to Start?</h4>
                  <p style={{ fontSize: '0.9rem', marginBottom: '20px' }}>
                    Let&apos;s discuss your project requirements and how we can help.
                  </p>
                  <Link
                    href="/contact"
                    className="btn-primary-custom"
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    Get Free Consultation <FaArrowRight />
                  </Link>

                  <hr style={{ margin: '32px 0', borderColor: 'var(--border-light)' }} />

                  <h4 style={{ marginBottom: '16px' }}>Other Services</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {services
                      .filter((s) => s.slug !== service.slug)
                      .slice(0, 4)
                      .map((s) => (
                        <Link
                          key={s.slug}
                          href={`/service/${s.slug}`}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '10px 14px',
                            borderRadius: 'var(--radius-sm)',
                            fontSize: '0.9rem',
                            fontWeight: 500,
                            color: 'var(--text-secondary)',
                            textDecoration: 'none',
                            transition: 'all 0.2s',
                            border: '1px solid var(--border-light)',
                          }}
                        >
                          <FaArrowRight style={{ fontSize: '0.7rem', color: 'var(--primary)' }} />
                          {s.title}
                        </Link>
                      ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
      </div>
    </PageTransition>
  );
}