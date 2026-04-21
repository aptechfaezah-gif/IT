import Link from 'next/link';
import { FaHome, FaArrowRight } from 'react-icons/fa';

export default function NotFound() {
  return (
    <section
      style={{
        background: 'var(--gradient-hero)',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '40px 20px',
      }}
    >
      <div>
        <div
          style={{
            fontSize: 'clamp(6rem, 15vw, 12rem)',
            fontWeight: 900,
            background: 'var(--gradient-primary)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            lineHeight: 1,
            marginBottom: '20px',
          }}
        >
          404
        </div>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '12px' }}>
          Page Not Found
        </h1>
        <p
          style={{
            color: 'rgba(255,255,255,0.6)',
            maxWidth: '500px',
            margin: '0 auto 36px',
            fontSize: '1.1rem',
          }}
        >
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/" className="btn-primary-custom">
            <FaHome /> Go Home
          </Link>
          <Link href="/contact" className="btn-outline-custom" style={{ borderColor: 'rgba(255,255,255,0.3)', color: '#fff' }}>
            Contact Us <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}