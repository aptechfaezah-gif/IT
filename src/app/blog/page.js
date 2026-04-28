import SectionHeading from '@/components/SectionHeading';
import BlogCard from '@/components/BlogCard';
import CTASection from '@/components/CTASection';
import ScrollReveal from '@/components/ScrollReveal';
import PageTransition from '@/components/PageTransition';
import blogPosts from '@/data/blog';
import BlogGridClient from './BlogGridClient';

export const metadata = {
  title: 'Blog',
  description:
    'Stay updated with the latest insights on web development, software engineering, AI, and digital transformation from the Jarries team.',
};

export default function BlogPage() {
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
              Our Blog
            </span>
            <h1 className="heading-rajdhani" style={{ color: '#fff', marginTop: '16px' }}>
              Insights & Articles
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
              Stay ahead with expert insights on technology, development best
              practices, and industry trends from our team.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="section-padding">
        <div className="container">
          <BlogGridClient posts={blogPosts} />
        </div>
      </section>

      <CTASection />
    </PageTransition>
  );
}