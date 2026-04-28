import HeroSection from '@/components/HeroSection';
import SectionHeading from '@/components/SectionHeading';
import ServiceCard from '@/components/ServiceCard';
import StatsCounter from '@/components/StatsCounter';
import PortfolioCard from '@/components/PortfolioCard';
import TestimonialSlider from '@/components/TestimonialSlider';
import CTASection from '@/components/CTASection';
import ScrollReveal from '@/components/ScrollReveal';
import PageTransition from '@/components/PageTransition';
import services from '@/data/services';
import portfolio from '@/data/portfolio';
import Link from 'next/link';
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa';

const clientLogos = [
  { name: 'ATC American Thread Collection', src: '/images/clients/atc.png' },
  { name: 'Deploy The Automators', src: '/images/clients/deploy.png' },
  { name: 'Peoples Steel Mills Ltd', src: '/images/clients/peoples-steel.png' },
  { name: 'Clips Girl', src: '/images/clients/clips-girl.png' },
  { name: 'Burshane', src: '/images/clients/burshane.png' },
  { name: 'The Automators Pvt LTD', src: '/images/clients/automators.png' },
  { name: 'Homeland Enterprises', src: '/images/clients/homeland.png' },
  { name: 'Alfalah Investments', src: '/images/clients/alfalah.png' },
  { name: 'Nordstrom', src: '/images/clients/nordstrom.png' },
  { name: 'Metco Textile (Pvt) Limited', src: '/images/clients/metco.png' },
  { name: 'The Real Deal', src: '/images/clients/real-deal.png' },
];

export default function Home() {
  return (
    <PageTransition>
      {/* Hero Section */}
      <HeroSection />

      {/* Services Section */}
      <section className="section-padding bg-secondary-custom">
        <div className="container">
          <SectionHeading
            badge="Our Services"
            title="Services We Offers"
            titleClassName="section-title-rajdhani"
            description="Delivering innovative solutions in Custom Software Development, Responsive Web Development,App Development, Result-driven SEO services, Creative Graphics Design, Strategic social media marketing, and expert IT consulting to elevate your business."
          />
          <div className="row g-4">
            {services.map((service, i) => (
              <div key={service.id} className="col-md-6 col-lg-4">
                <ServiceCard service={service} index={i} />
              </div>
            ))}
          </div>
          <ScrollReveal>
            <div className="text-center mt-5">
              <Link href="/services" className="btn-primary-custom">
                View All Services <FaArrowRight />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Valuable Clients */}
      <section className="section-padding clients-section">
        <div className="container">
          <div className="clients-heading-panel">
            <SectionHeading
              badge="Our Clients"
              title="Our Valueable Clients"
              titleClassName="section-title-rajdhani"
              description="Our respected partners span diverse industries, trusting us to deliver tailored ERP solutions and IT services that drive results while prioritizing end users satisfaction. From enterprise resource planning to digital transformation, we’re proud to support businesses of all sizes in achieving their goals, improving operational efficiency, and excelling in the competitive digital landscape."
            />
          </div>
        </div>
        <div className="clients-marquee-wrap">
          <div className="clients-marquee-track">
            {[...clientLogos, ...clientLogos].map((client, index) => (
              <div
                key={`${client.name}-${index}`}
                className={`client-logo-pill client-logo-pill--image ${client.className || ''}`.trim()}
              >
                <img className="client-logo-img" src={client.src} alt={client.name} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="section-padding">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <ScrollReveal animation="fadeLeft">
                <div className="about-preview-visual">
                  <div
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(15, 23, 42, 0.3), rgba(15, 23, 42, 0.3)), url('/images/about-preview.png')",
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      borderRadius: 'var(--radius-xl)',
                      height: '450px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '6rem',
                        fontWeight: 900,
                        color: 'rgba(255,255,255,0.15)',
                        position: 'relative',
                      }}
                    >
                      NT
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            </div>
            <div className="col-lg-6">
              <ScrollReveal animation="fadeRight">
                <span className="badge-custom">About Jarries</span>
                <h2 className="about-title-rajdhani" style={{ marginTop: '16px' }}>
                  We&apos;re a Team of{' '}
                  <span className="text-gradient">Innovators & Problem Solvers</span>
                </h2>
                <p style={{ fontSize: '1.05rem', lineHeight: 1.8 }}>
                  Founded in 2012, Jarries has grown from a small startup to a global
                  technology partner for businesses of all sizes. We combine technical
                  excellence with creative thinking to deliver solutions that make a
                  real impact.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', margin: '24px 0' }}>
                  {[
                    'Industry-leading software development practices',
                    'Agile methodology for faster delivery',
                    'Dedicated team of 50+ expert developers',
                    '24/7 support and maintenance',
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
                      <FaCheckCircle style={{ color: 'var(--primary)', flexShrink: 0 }} />
                      {item}
                    </div>
                  ))}
                </div>
                <Link href="/about" className="btn-primary-custom">
                  Learn More About Us <FaArrowRight />
                </Link>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsCounter />

      {/* Portfolio Preview */}
      <section className="section-padding bg-secondary-custom">
        <div className="container">
          <SectionHeading
            badge="Our Portfolio"
            title="Projects That Speak Results"
            titleClassName="section-title-rajdhani"
            description="Explore our recent work and see how we've helped businesses across industries achieve their technology goals."
          />
          <div className="row g-4">
            {portfolio.slice(0, 3).map((project, i) => (
              <div key={project.id} className="col-md-6 col-lg-4">
                <PortfolioCard project={project} index={i} />
              </div>
            ))}
          </div>
          <ScrollReveal>
            <div className="text-center mt-5">
              <Link href="/portfolio" className="btn-primary-custom">
                View All Projects <FaArrowRight />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container">
          <SectionHeading
            badge="Testimonials"
            title="What Our Clients Say"
            titleClassName="section-title-rajdhani"
            description="Don't just take our word for it. Here's what our clients have to say about working with us."
          />
          <TestimonialSlider />
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </PageTransition>
  );
}