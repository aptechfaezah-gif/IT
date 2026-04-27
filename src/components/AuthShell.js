'use client';

import ScrollReveal from './ScrollReveal';
import './AuthShell.css';

export default function AuthShell({ badge = 'Akun', title, subtitle, children }) {
  return (
    <section className="auth-wrap">
      <div className="auth-bg" aria-hidden="true" />
      <div className="container auth-container">
        <div className="auth-grid">
          <ScrollReveal animation="fadeLeft">
            <div className="auth-aside">
              <span className="badge-custom">{badge}</span>
              <h1 className="auth-title">{title}</h1>
              <p className="auth-subtitle">{subtitle}</p>
              <div className="auth-points">
                <div className="auth-point">
                  <span className="auth-dot" />
                  UI modern, cepat, dan responsif.
                </div>
                <div className="auth-point">
                  <span className="auth-dot" />
                  Fokus keamanan & pengalaman pengguna.
                </div>
                <div className="auth-point">
                  <span className="auth-dot" />
                  Multi-device: desktop & mobile.
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="fadeRight">
            <div className="auth-card">{children}</div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

