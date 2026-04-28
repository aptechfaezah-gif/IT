import SectionHeading from '@/components/SectionHeading';
import ServiceCard from '@/components/ServiceCard';
import CTASection from '@/components/CTASection';
import PageTransition from '@/components/PageTransition';
import ScrollReveal from '@/components/ScrollReveal';
import services from '@/data/services';

export const metadata = {
  title: 'Services',
  description:
    'Explore our comprehensive IT services including web development, mobile apps, software development, ERP solutions, UI/UX design, and digital marketing.',
};

export default function ServicesPage() {
  return (
    <PageTransition>
      {/* Page Header */}
      <section
        style={{
          background: 'var(--gradient-hero)',
          padding: '160px 0 80px',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <ScrollReveal>
            <span className="badge-custom" style={{ background: 'rgba(79,70,229,0.2)', borderColor: 'transparent' }}>
              What We Do
            </span>
            <h1 className="heading-rajdhani" style={{ color: '#fff', marginTop: '16px' }}>
              Our Services
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
              Comprehensive technology solutions designed to help your business
              innovate, grow, and succeed in the digital landscape.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container">
          <div className="row g-4">
            {services.map((service, i) => (
              <div key={service.id} className="col-md-6 col-lg-4">
                <ServiceCard service={service} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-secondary-custom">
        <div className="container">
          <SectionHeading
            badge="Our Process"
            title="How We Deliver Excellence"
            titleClassName="section-title-rajdhani"
            description="Our proven 4-step methodology ensures every project is delivered on time, on budget, and beyond expectations."
          />
          <div className="row g-4">
            {[
              { step: '01', title: 'Discovery', desc: 'We begin by understanding your business, goals, and challenges through in-depth consultations and research.' },
              { step: '02', title: 'Strategy & Design', desc: 'Our team creates a detailed project roadmap, wireframes, and prototypes aligned with your vision.' },
              { step: '03', title: 'Development', desc: 'Using Agile methodology, we build your solution with clean code, regular demos, and continuous feedback loops.' },
              { step: '04', title: 'Launch & Support', desc: 'We deploy your solution, provide training, and offer ongoing maintenance and support for continued success.' },
            ].map((item, i) => (
              <div key={i} className="col-md-6 col-lg-3">
                <ScrollReveal animation="fadeUp" delay={i * 0.1}>
                  <div
                    style={{
                      textAlign: 'center',
                      padding: '36px 24px',
                      background: 'var(--bg-primary)',
                      borderRadius: 'var(--radius-lg)',
                      border: '1px solid var(--border-light)',
                      height: '100%',
                      boxShadow: '0 18px 40px rgba(15, 23, 42, 0.12)',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '2.5rem',
                        fontWeight: 900,
                        background: 'var(--gradient-primary)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        marginBottom: '16px',
                      }}
                    >
                      {item.step}
                    </div>
                    <h4 className="heading-rajdhani" style={{ fontSize: '1.3rem', marginBottom: '10px' }}>
                      {item.title}
                    </h4>
                    <p style={{ fontSize: '0.9rem', margin: 0 }}>{item.desc}</p>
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