'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { FaEnvelope, FaEye, FaEyeSlash, FaLock, FaUser } from 'react-icons/fa';
import '@/components/AuthForm.css';

export default function DaftarForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitting(true);
        setTimeout(() => router.push('/login'), 250);
      }}
      className="auth-form"
    >
      <div className="auth-field">
        <label className="auth-label" htmlFor="signup-name">
          Nama Lengkap
        </label>
        <div className="auth-inputWrap">
          <span className="auth-inputIcon" aria-hidden="true">
            <FaUser />
          </span>
          <input
            id="signup-name"
            required
            name="name"
            className="auth-input"
            placeholder="Nama lengkap"
            autoComplete="name"
          />
        </div>
      </div>

      <div className="auth-field">
        <label className="auth-label" htmlFor="signup-email">
          Email
        </label>
        <div className="auth-inputWrap">
          <span className="auth-inputIcon" aria-hidden="true">
            <FaEnvelope />
          </span>
          <input
            id="signup-email"
            required
            type="email"
            name="email"
            className="auth-input"
            placeholder="contoh@email.com"
            autoComplete="email"
          />
        </div>
      </div>

      <div className="auth-field">
        <label className="auth-label" htmlFor="signup-password">
          Password
        </label>
        <div className="auth-inputWrap">
          <span className="auth-inputIcon" aria-hidden="true">
            <FaLock />
          </span>
          <input
            id="signup-password"
            required
            name="password"
            type={showPassword ? 'text' : 'password'}
            className="auth-input"
            placeholder="Buat password"
            autoComplete="new-password"
          />
          <button
            type="button"
            className="auth-eye"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
      </div>

      <label className="auth-check" style={{ marginTop: 4 }}>
        <input required type="checkbox" name="terms" />
        Saya setuju dengan <Link href="/terms-of-service">Syarat & Ketentuan</Link>
      </label>

      <button
        type="submit"
        className="btn-primary-custom auth-submit"
        disabled={submitting}
        aria-busy={submitting}
      >
        {submitting ? 'Memproses…' : 'Daftar'}
      </button>

      <div className="auth-foot">
        Sudah punya akun? <Link href="/login">Login</Link>
      </div>
    </form>
  );
}

