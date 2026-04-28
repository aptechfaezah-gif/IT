import { notFound } from 'next/navigation';
import Link from 'next/link';
import { FaArrowLeft, FaClock, FaTag, FaUser } from 'react-icons/fa';
import blogPosts from '@/data/blog';
import BlogCard from '@/components/BlogCard';
import ScrollReveal from '@/components/ScrollReveal';
import PageTransition from '@/components/PageTransition';

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | Jarries Blog`,
      description: post.excerpt,
      type: 'article',
    },
  };
}

export default function BlogDetailPage({ params }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <PageTransition>
      <div className="blog-detail-page">
      {/* Header */}
      <section
        style={{
          background: 'var(--gradient-hero)',
          padding: '160px 0 80px',
        }}
      >
        <div className="container">
          <ScrollReveal>
            <div style={{ maxWidth: '800px' }}>
              <Link
                href="/blog"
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
                <FaArrowLeft /> Back to Blog
              </Link>
              <span
                style={{
                  display: 'inline-block',
                  padding: '6px 14px',
                  background: 'var(--primary)',
                  color: '#fff',
                  borderRadius: '50px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  marginBottom: '16px',
                }}
              >
                {post.category}
              </span>
              <h1 style={{ color: '#fff', fontSize: 'clamp(2rem, 4vw, 2.8rem)' }}>
                {post.title}
              </h1>
              <div
                style={{
                  display: 'flex',
                  gap: '20px',
                  marginTop: '20px',
                  flexWrap: 'wrap',
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
                  <FaUser /> {post.author}, {post.authorRole}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
                  <FaClock /> {post.readTime}
                </span>
                <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
                  {new Date(post.date).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-8">
              <ScrollReveal>
                <article
                  style={{
                    fontSize: '1.05rem',
                    lineHeight: 2,
                    color: 'var(--text-secondary)',
                  }}
                >
                  {post.content.split('\n\n').map((block, i) => {
                    if (block.startsWith('## ')) {
                      return (
                        <h2
                          key={i}
                          style={{
                            fontSize: '1.5rem',
                            color: 'var(--text-primary)',
                            marginTop: '32px',
                            marginBottom: '16px',
                          }}
                        >
                          {block.replace('## ', '')}
                        </h2>
                      );
                    }
                    if (block.startsWith('- ')) {
                      return (
                        <ul key={i} style={{ paddingLeft: '20px', margin: '16px 0' }}>
                          {block.split('\n').map((li, j) => (
                            <li key={j} style={{ marginBottom: '8px' }}>
                              {li.replace('- ', '')}
                            </li>
                          ))}
                        </ul>
                      );
                    }
                    return <p key={i}>{block}</p>;
                  })}
                </article>

                {/* Tags */}
                <div
                  style={{
                    display: 'flex',
                    gap: '8px',
                    flexWrap: 'wrap',
                    marginTop: '40px',
                    paddingTop: '24px',
                    borderTop: '1px solid var(--border-light)',
                  }}
                >
                  <FaTag style={{ color: 'var(--text-tertiary)', marginTop: '6px' }} />
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        padding: '6px 14px',
                        background: 'var(--bg-secondary)',
                        border: '1px solid var(--border-light)',
                        borderRadius: '50px',
                        fontSize: '0.8rem',
                        color: 'var(--text-secondary)',
                        fontWeight: 500,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4">
              <ScrollReveal animation="fadeRight" delay={0.2}>
                <div
                  style={{
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-light)',
                    borderRadius: 'var(--radius-xl)',
                    padding: '32px',
                    position: 'sticky',
                    top: '100px',
                  }}
                >
                  <h4 style={{ marginBottom: '20px' }}>About the Author</h4>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
                    <div
                      style={{
                        width: '50px',
                        height: '50px',
                        background: 'var(--gradient-primary)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <span style={{ color: '#fff', fontWeight: 700 }}>
                        {post.author.split(' ').map((n) => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h5 style={{ margin: 0, fontSize: '1rem' }}>{post.author}</h5>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)' }}>
                        {post.authorRole}
                      </span>
                    </div>
                  </div>

                  <hr style={{ borderColor: 'var(--border-light)' }} />

                  <h4 style={{ marginBottom: '16px', marginTop: '20px' }}>Recent Posts</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {blogPosts
                      .filter((p) => p.slug !== post.slug)
                      .map((p) => (
                        <Link
                          key={p.slug}
                          href={`/blog/${p.slug}`}
                          style={{
                            fontSize: '0.9rem',
                            fontWeight: 600,
                            color: 'var(--text-primary)',
                            textDecoration: 'none',
                            padding: '12px',
                            borderRadius: 'var(--radius-sm)',
                            border: '1px solid var(--border-light)',
                            transition: 'all 0.2s',
                          }}
                        >
                          {p.title}
                        </Link>
                      ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div style={{ marginTop: '80px' }}>
              <h2 style={{ marginBottom: '32px' }}>Related Articles</h2>
              <div className="row g-4">
                {relatedPosts.map((p, i) => (
                  <div key={p.id} className="col-md-6">
                    <BlogCard post={p} index={i} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      </div>
    </PageTransition>
  );
}