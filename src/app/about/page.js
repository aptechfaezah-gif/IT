import SectionHeading from '@/components/SectionHeading';
import StatsCounter from '@/components/StatsCounter';
import CTASection from '@/components/CTASection';
import ScrollReveal from '@/components/ScrollReveal';
import PageTransition from '@/components/PageTransition';
import { FaCheckCircle, FaBullseye, FaEye, FaHeart } from 'react-icons/fa';

export const metadata = {
  title: 'About Us',
  description:
    'Learn about Jarries IT software company — a leading IT services company with 12+ years of experience delivering premium software solutions for businesses worldwide.',
};

export default function AboutPage() {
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
              About Jarries IT software company
            </span>
            <h1 style={{ color: '#fff', marginTop: '16px' }}>Our Story</h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
              From a small startup to a global technology partner — discover the journey
              that made us who we are today.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <ScrollReveal animation="fadeLeft">
                <div
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(15, 23, 42, 0.45), rgba(15, 23, 42, 0.45)), url('/images/about-team.png')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    borderRadius: 'var(--radius-xl)',
                    height: '400px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                    <span style={{ fontSize: '4rem', fontWeight: 900, color: 'rgba(255,255,255,0.2)' }}>
                      Since 2012
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            </div>
            <div className="col-lg-6">
              <ScrollReveal animation="fadeRight">
                <span className="badge-custom">Who We Are</span>
                <h2 style={{ marginTop: '16px' }}>
                  Building the Future, <span className="text-gradient">One Line of Code</span> at a Time
                </h2>
                <p style={{ lineHeight: 1.8 }}>
                  Jarries IT software company was founded in 2012 with a simple mission: to help businesses
                  leverage technology for growth. What started as a three-person web
                  development shop has evolved into a full-service IT solutions provider
                  with over 50 talented professionals serving clients across 15+ countries.
                </p>
                <p style={{ lineHeight: 1.8 }}>
                  We believe that great technology should be accessible to businesses of
                  all sizes. Our team combines deep technical expertise with business
                  acumen to deliver solutions that don&apos;t just work — they drive
                  measurable results.
                </p>
                <img
                  src="/images/office.png"
                  alt="Team collaboration at office"
                  style={{
                    width: '100%',
                    height: '240px',
                    objectFit: 'cover',
                    borderRadius: 'var(--radius-lg)',
                    marginBottom: '20px',
                    border: '1px solid var(--border-light)',
                  }}
                />
                {[
                  '12+ years of industry experience',
                  '500+ successful projects delivered',
                  'Agile-first development approach',
                  'ISO 27001 certified processes',
                ].map((item, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      marginBottom: '10px',
                      fontSize: '0.95rem',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <FaCheckCircle style={{ color: 'var(--primary)', flexShrink: 0 }} />
                    {item}
                  </div>
                ))}
              </ScrollReveal>
            </div>
          </div>
          <div className="row g-4" style={{ marginTop: '18px' }}>
            {[
              '/images/team/member1.png',
              '/images/team/member2.png',
              '/images/team/member3.png',
              '/images/team/member4.png',
            ].map((img, i) => (
              <div key={img} className="col-md-6 col-lg-3">
                <ScrollReveal animation="fadeUp" delay={i * 0.08}>
                  <img
                    src={img}
                    alt={`About gallery ${i + 1}`}
                    style={{
                      width: '100%',
                      height: '220px',
                      objectFit: 'cover',
                      borderRadius: 'var(--radius-lg)',
                      border: '1px solid var(--border-light)',
                      boxShadow: 'var(--shadow-md)',
                    }}
                  />
                </ScrollReveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="section-padding bg-secondary-custom">
        <div className="container">
          <SectionHeading
            badge="What Drives Us"
            title="Mission, Vision & Values"
          />
          <div className="row g-4">
            {[
              {
                icon: <FaBullseye />,
                title: 'Our Mission',
                desc: 'To empower businesses with innovative technology solutions that drive growth, efficiency, and competitive advantage in an ever-evolving digital landscape.',
                color: '#4f46e5',
              },
              {
                icon: <FaEye />,
                title: 'Our Vision',
                desc: 'To be the most trusted global technology partner, known for transforming businesses through cutting-edge solutions and unwavering commitment to excellence.',
                color: '#06b6d4',
              },
              {
                icon: <FaHeart />,
                title: 'Our Values',
                desc: 'Innovation, integrity, collaboration, and client success are at the heart of everything we do. We believe in building lasting partnerships, not just projects.',
                color: '#ec4899',
              },
            ].map((item, i) => (
              <div key={i} className="col-md-4">
                <ScrollReveal animation="fadeUp" delay={i * 0.15}>
                  <div
                    style={{
                      background: 'var(--bg-primary)',
                      border: '1px solid var(--border-light)',
                      borderRadius: 'var(--radius-lg)',
                      padding: '40px 30px',
                      textAlign: 'center',
                      height: '100%',
                    }}
                  >
                    <div
                      style={{
                        width: '64px',
                        height: '64px',
                        background: `${item.color}15`,
                        borderRadius: 'var(--radius-md)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 20px',
                        fontSize: '1.5rem',
                        color: item.color,
                      }}
                    >
                      {item.icon}
                    </div>
                    <h3 style={{ fontSize: '1.25rem' }}>{item.title}</h3>
                    <p style={{ margin: 0, fontSize: '0.95rem' }}>{item.desc}</p>
                  </div>
                </ScrollReveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsCounter />

      {/* Why Choose Us */}
      <section className="section-padding">
        <div className="container">
          <SectionHeading
            badge="Why Choose Us"
            title="Why Choose Us"
            description="We combine strategy, technology, and execution to deliver meaningful outcomes for every client."
          />
          <div className="row g-4 justify-content-center">
            {[
              'Customer-Centric Approach',
              'Innovation-Driven',
              'Proven Results',
              'Tailored Solutions',
              'Experienced Team',
            ].map((item, i) => (
              <div key={item} className="col-md-6 col-lg-4">
                <ScrollReveal animation="fadeUp" delay={i * 0.1}>
                  <div
                    style={{
                      background: 'var(--bg-primary)',
                      border: '1px solid var(--border-light)',
                      borderRadius: 'var(--radius-lg)',
                      padding: '24px 20px',
                      height: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      boxShadow: 'var(--shadow-sm)',
                    }}
                  >
                    <FaCheckCircle style={{ color: 'var(--primary)', fontSize: '1.1rem', flexShrink: 0 }} />
                    <span style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--text-primary)' }}>
                      {item}
                    </span>
                  </div>
                </ScrollReveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </PageTransition>
  );
}