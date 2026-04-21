'use client';

import Link from 'next/link';
import { FaArrowRight, FaClock } from 'react-icons/fa';
import ScrollReveal from './ScrollReveal';
import './BlogCard.css';

export default function BlogCard({ post, index = 0 }) {
  return (
    <ScrollReveal animation="fadeUp" delay={index * 0.1}>
      <Link href={`/blog/${post.slug}`} className="blog-card-link">
        <article className="blog-card">
          <div className="blog-card-image">
            <div className="blog-image-placeholder">
              <span>{post.category.charAt(0)}</span>
            </div>
            <span className="blog-card-category">{post.category}</span>
          </div>
          <div className="blog-card-body">
            <div className="blog-card-meta">
              <span className="blog-card-date">{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              <span className="blog-card-read">
                <FaClock /> {post.readTime}
              </span>
            </div>
            <h3 className="blog-card-title">{post.title}</h3>
            <p className="blog-card-excerpt">{post.excerpt}</p>
            <div className="blog-card-footer">
              <span className="blog-card-author">By {post.author}</span>
              <span className="blog-card-cta">
                Read More <FaArrowRight />
              </span>
            </div>
          </div>
        </article>
      </Link>
    </ScrollReveal>
  );
}