import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from 'react-icons/fa';
import ContactForm from '@/components/ContactForm';
import ScrollReveal from '@/components/ScrollReveal';
import PageTransition from '@/components/PageTransition';

export const metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with Jarries for a free consultation. We help businesses with web development, mobile apps, software development, and IT consulting.',
};

const contactInfo = [
  {
    icon: <FaMapMarkerAlt />,
    title: 'Our Office',
    details: ['A91, Anwar-e-Ibrahim Society, Shah Faisal Town, Karachi 75200'],
    color: '#4f46e5',
  },
  {
    icon: <FaPhoneAlt />,
    title: 'Phone',
    details: ['+92 21 34492242'],
    color: '#06b6d4',
  },
  {
    icon: <FaEnvelope />,
    title: 'Email',
    details: ['info@jarries.com'],
    color: '#8b5cf6',
  },
  {
    icon: <FaClock />,
    title: 'Working Hours',
    details: ['Monday - Friday: 9AM - 10PM', 'Saturday: 9AM - 10PM'],
    color: '#f59e0b',
  },
];

export default function ContactPage() {
  return (
    <PageTransition>
      <div className="contact-page">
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
              Get In Touch
            </span>
            <h1 style={{ color: '#fff', marginTop: '16px' }}>Contact Us</h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
              Ready to elevate your business? Get in touch with us today! Our team is here to answer your questions,
              discuss your needs, and provide personalized solutions. Reach out via phone, email, or our contact form,
              and let’s start your journey together!
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Cards */}
      <section style={{ padding: '80px 0 0' }}>
        <div className="container">
          <div className="row g-4">
            {contactInfo.map((info, i) => (
              <div key={i} className="col-md-6 col-lg-3">
                <ScrollReveal animation="fadeUp" delay={i * 0.1}>
                  <div
                    style={{
                      textAlign: 'center',
                      padding: '32px 20px',
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border-light)',
                      borderRadius: 'var(--radius-lg)',
                      height: '100%',
                    }}
                  >
                    <div
                      style={{
                        width: '56px',
                        height: '56px',
                        background: `${info.color}15`,
                        borderRadius: 'var(--radius-md)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 16px',
                        fontSize: '1.3rem',
                        color: info.color,
                      }}
                    >
                      {info.icon}
                    </div>
                    <h4 style={{ fontSize: '1.05rem', marginBottom: '8px' }}>{info.title}</h4>
                    {info.details.map((detail, j) => (
                      <p key={j} style={{ margin: '2px 0', fontSize: '0.9rem' }}>
                        {info.title === 'Email' ? (
                          <a
                            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(detail)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: 'inherit', textDecoration: 'none' }}
                          >
                            {detail}
                          </a>
                        ) : (
                          detail
                        )}
                      </p>
                    ))}
                  </div>
                </ScrollReveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="section-padding">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-5">
              <ScrollReveal animation="fadeLeft">
                <span className="badge-custom">Free Consultation</span>
                <h2 style={{ marginTop: '16px' }}>
                  Let&apos;s Build Something{' '}
                  <span className="text-gradient">Amazing Together</span>
                </h2>
                <p style={{ lineHeight: 1.8 }}>
                  Tell us about your project and we&apos;ll get back to you within
                  24 hours with a detailed proposal. No commitment required.
                </p>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                    marginTop: '24px',
                  }}
                >
                  {[
                    'Free initial consultation',
                    'Detailed project proposal within 48 hours',
                    'Transparent pricing — no hidden costs',
                    'NDA available upon request',
                  ].map((item, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        fontSize: '0.95rem',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <span
                        style={{
                          width: '24px',
                          height: '24px',
                          background: 'rgba(16, 185, 129, 0.1)',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.7rem',
                          color: '#10b981',
                          flexShrink: 0,
                        }}
                      >
                        ✓
                      </span>
                      {item}
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
            <div className="col-lg-7">
              <ScrollReveal animation="fadeRight" delay={0.2}>
                <ContactForm />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section>
        <div style={{ height: '420px', background: 'var(--bg-tertiary)', position: 'relative' }}>
          <iframe
            title="Office location map"
            src="https://www.google.com/maps?q=A91%2C%20Anwar-e-Ibrahim%20Society%2C%20Shah%20Faisal%20Town%2C%20Karachi%2075200&z=16&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0, display: 'block' }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              display: 'grid',
              placeItems: 'center',
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                transform: 'translateY(-16px)',
                filter: 'drop-shadow(0 10px 16px rgba(15, 23, 42, 0.35))',
              }}
            >
              <FaMapMarkerAlt style={{ fontSize: '42px', color: '#ef4444' }} />
            </div>
          </div>
        </div>
      </section>
      </div>
    </PageTransition>
  );
}