import SectionHeading from '@/components/SectionHeading';
import StatsCounter from '@/components/StatsCounter';
import CTASection from '@/components/CTASection';
import ScrollReveal from '@/components/ScrollReveal';
import PageTransition from '@/components/PageTransition';
import { FaCheckCircle, FaBullseye, FaEye, FaHeart } from 'react-icons/fa';

export const metadata = {
  title: 'About Us',
  description:
    'Learn about Jarries — a leading IT services company with 12+ years of experience delivering premium software solutions for businesses worldwide.',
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
              About Jarries
            </span>
            <h1 className="heading-rajdhani" style={{ color: '#fff', marginTop: '16px' }}>
              Our Story
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
              We are a dynamic digital solutions provider dedicated to empowering businesses through tailored software,
              web development, and marketing services. With a focus on innovation and results, we help brands grow,
              engage, and thrive in a competitive digital world.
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
                <h2 className="heading-rajdhani" style={{ marginTop: '16px' }}>
                  Building the Future, <span className="text-gradient">One Line of Code</span> at a Time
                </h2>
                <p style={{ lineHeight: 1.8 }}>
                  Jarries was founded in 2012 with a simple mission: to help businesses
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
            titleClassName="section-title-rajdhani"
          />
          <div className="row g-4">
            {[
              {
                icon: <FaBullseye />,
                title: 'Our Mission',
                desc: 'To empower businesses with cutting-edge digital solutions that simplify processes, enhance visibility, and fuel long-term success. We aim to create impactful experiences that connect brands with their audiences.',
                color: '#4f46e5',
              },
              {
                icon: <FaEye />,
                title: 'Who Are We',
                desc: 'We are a dedicated team of digital experts passionate about helping businesses succeed online. Combining innovation with experience, we specialize in delivering customized digital solutions that drive growth, efficiency, and competitive advantage.',
                color: '#06b6d4',
              },
              {
                icon: <FaHeart />,
                title: 'What We Do',
                desc: 'We provide a full range of digital services, including Software Development, Web Development, SEO, Graphics Design, Social Media Marketing, and IT Consulting. Our holistic approach ensures each solution is strategically designed to support your unique business goals.',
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
                      boxShadow: '0 18px 40px rgba(15, 23, 42, 0.12)',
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
                    <h3 className="heading-rajdhani about-card-heading" style={{ fontSize: '1.35rem' }}>
                      {item.title}
                    </h3>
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
          <ScrollReveal animation="fadeUp">
            <SectionHeading
              badge="Why Choose Us"
              title="Why Choose Us"
              titleClassName="section-title-rajdhani"
              description="With tailored solutions and a customer-first approach, we use Agile Project Management to drive innovation and keep you ahead in the digital landscape.Our commitment to efficiency and quality ensures seamless execution, faster delivery, and continuous improvement for your success."
            />
            <div className="row g-4 justify-content-center">
              {[
                {
                  title: 'Customer-Centric Approach',
                  desc: 'Your success is our priority. We focus on clear communication, timely delivery, and exceptional support to keep you informed and confident at every step.',
                },
                {
                  title: 'Innovation-Driven',
                  desc: 'We stay ahead of industry trends to provide you with the latest and most effective technologies, helping you maintain a competitive edge.',
                },
                {
                  title: 'Proven Results',
                  desc: 'Our track record speaks for itself. With a portfolio of successful projects and satisfied clients, we’re committed to achieving measurable results for your business.',
                },
                {
                  title: 'Tailored Solutions',
                  desc: 'We understand that every business is unique. Our solutions are customized to meet your specific needs, ensuring maximum impact and efficiency.',
                },
                {
                  title: 'Experienced Team',
                  desc: 'Our team of experts brings years of experience across various digital domains, delivering reliable, high-quality results you can trust.',
                },
              ].map((item, i) => (
                <div key={item.title} className="col-md-6 col-lg-4">
                  <ScrollReveal animation="fadeUp" delay={i * 0.1}>
                    <div
                      className="about-choose-card"
                      style={{
                        background: 'var(--bg-primary)',
                        border: '1px solid var(--border-light)',
                        borderRadius: 'var(--radius-lg)',
                        padding: '24px 20px',
                        height: '100%',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <FaCheckCircle style={{ color: 'var(--primary)', fontSize: '1.1rem', flexShrink: 0 }} />
                        <span
                          className="heading-rajdhani"
                          style={{ fontWeight: 700, fontSize: '1.18rem', color: 'var(--text-primary)' }}
                        >
                          {item.title}
                        </span>
                      </div>
                      {item.desc && (
                        <p
                          style={{
                            margin: '12px 0 0',
                            fontSize: '0.95rem',
                            lineHeight: 1.7,
                            color: 'var(--text-secondary)',
                          }}
                        >
                          {item.desc}
                        </p>
                      )}
                    </div>
                  </ScrollReveal>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTASection />
    </PageTransition>
  );
}