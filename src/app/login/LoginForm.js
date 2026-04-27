'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { FaEnvelope, FaEye, FaEyeSlash, FaLock } from 'react-icons/fa';
import '@/components/AuthForm.css';

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitting(true);
        setTimeout(() => router.push('/account'), 250);
      }}
      className="auth-form"
    >
      <div className="auth-field">
        <label className="auth-label" htmlFor="login-user">
          Email / Username
        </label>
        <div className="auth-inputWrap">
          <span className="auth-inputIcon" aria-hidden="true">
            <FaEnvelope />
          </span>
          <input
            id="login-user"
            required
            name="user"
            className="auth-input"
            placeholder="contoh@email.com"
            autoComplete="username"
          />
        </div>
      </div>

      <div className="auth-field">
        <label className="auth-label" htmlFor="login-password">
          Password
        </label>
        <div className="auth-inputWrap">
          <span className="auth-inputIcon" aria-hidden="true">
            <FaLock />
          </span>
          <input
            id="login-password"
            required
            name="password"
            type={showPassword ? 'text' : 'password'}
            className="auth-input"
            placeholder="Masukkan password"
            autoComplete="current-password"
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

      <div className="auth-row">
        <label className="auth-check">
          <input type="checkbox" name="remember" />
          Ingat saya
        </label>
        <Link href="/contact">Lupa password?</Link>
      </div>

      <button
        type="submit"
        className="btn-primary-custom auth-submit"
        disabled={submitting}
        aria-busy={submitting}
      >
        {submitting ? 'Memproses…' : 'Login'}
      </button>

      <div className="auth-foot">
        Belum punya akun? <Link href="/daftar">Daftar</Link>
      </div>
    </form>
  );
}

