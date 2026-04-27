'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FaArrowRight, FaClock } from 'react-icons/fa';
import './BlogCard.css';

export default function BlogCard({ post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="blog-card-link">
      <article className="blog-card">
        <div className="blog-card-image">
          {post.image ? (
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="blog-image"
            />
          ) : (
            <div className="blog-image-placeholder">
              <span>{post.category.charAt(0)}</span>
            </div>
          )}
          <span className="blog-card-category">{post.category}</span>
        </div>
        <div className="blog-card-body">
          <div className="blog-card-meta">
            <span className="blog-card-date">
              {new Date(post.date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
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
  );
}