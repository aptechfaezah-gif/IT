import Link from 'next/link';
import PageTransition from '@/components/PageTransition';

export const metadata = {
  title: 'Account',
};

export default function AccountPage() {
  return (
    <PageTransition>
      <section className="section-padding" style={{ paddingTop: 'calc(var(--navbar-height) + 40px)' }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <span className="badge-custom">Akun</span>
          <h1 style={{ marginTop: 12 }}>Account</h1>
          <p>Ini halaman akun placeholder. Dari sini kamu bisa arahkan ke login/daftar.</p>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 18 }}>
            <Link href="/login" className="btn-primary-custom">
              Login
            </Link>
            <Link href="/daftar" className="btn-outline-custom">
              Daftar
            </Link>
            <Link href="/" className="btn-outline-custom">
              Home
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

