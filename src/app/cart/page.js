import Link from 'next/link';
import PageTransition from '@/components/PageTransition';
import './cart.css';

export const metadata = {
  title: 'Cart',
};

export default function CartPage() {
  return (
    <PageTransition>
      <section className="section-padding" style={{ paddingTop: 'calc(var(--navbar-height) + 40px)' }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <span className="badge-custom">Cart</span>
          <h1 className="cart-heading" style={{ marginTop: 12 }}>
            Keranjang
          </h1>
          <p>Keranjang masih kosong. Ini halaman placeholder yang sudah terhubung dari icon cart.</p>
          <div style={{ marginTop: 18 }}>
            <Link href="/" className="btn-primary-custom">
              Kembali ke Home
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

