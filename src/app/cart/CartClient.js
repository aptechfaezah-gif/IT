'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import '@/components/Navbar.css';
import './cart.css';

const recoSlides = Array.from({ length: 8 }).map((_, i) => ({
  id: i,
  name: 'Galaxy A57 5G Silicone Case',
  price: 'Rp349.000',
}));

const formatIDR = (value) => {
  const formatted = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);

  // Match "Rp8.299.000" style (no space)
  return formatted.replace(/\s/g, '');
};

export default function CartClient() {
  const slides = useMemo(() => recoSlides, []);
  const [activeSlide, setActiveSlide] = useState(0);
  const [qty, setQty] = useState(1);
  const [itemDeleted, setItemDeleted] = useState(false);
  const unitPrice = 8299000;
  const subtotal = itemDeleted ? 0 : unitPrice * qty;
  const total = subtotal;
  const cartCount = itemDeleted ? 0 : qty;

  return (
    <>
      <header className="cart-topbar">
        <div className="container cart-topbar-inner">
          <Link href="/" className="cart-brand" aria-label="Home">
            <span className="cart-brandMark">J</span>
            <span className="cart-brandText">Jarries</span>
          </Link>

          <nav className="cart-links" aria-label="Cart navigation">
            <Link href="/services" className="cart-link">
              Services
            </Link>
            <Link href="/portfolio" className="cart-link">
              Portfolio
            </Link>
            <Link href="/contact" className="cart-link">
              Contact
            </Link>
          </nav>

          <div className="cart-actions" aria-label="Actions">
            <Link href="/login" className="cart-actionLink">
              Login
            </Link>
            <Link href="/account" className="cart-actionLink">
              Account
            </Link>
            <Link href="/cart" className="cart-cartBtn" aria-label="Cart">
              Cart
              <span className="cart-badge" aria-label={`${cartCount} items`}>
                {cartCount}
              </span>
            </Link>
          </div>
        </div>
      </header>

      <section className="pl-cartPage">
        <div className="container">
          <div className="pl-cart-banner">
            <div className="pl-cart-bannerTitle">Exclusive Offer</div>
            <div className="pl-cart-bannerText">
              Cashback hingga Rp 700ribu special Live Shop dengan kode voucher
            </div>
          </div>

          <div className="pl-cart-grid">
            <section className="pl-cart-left">
              <div className="pl-cart-muted">
                {itemDeleted ? 'Anda tidak memiliki produk di troli' : 'Anda memiliki 1 produk di troli'}
              </div>

              {!itemDeleted && (
                <div className="pl-cart-item">
                  <div className="pl-cart-itemImg" aria-label="Image area" />
                  <div className="pl-cart-itemInfo">
                    <div className="pl-cart-itemName">Galaxy A57 5G</div>
                    <div className="pl-cart-itemMeta">Awesome Navy, 8 GB 256 GB</div>
                    <div className="pl-cart-itemMeta">SM-A576BDSXID</div>
                  </div>

                  <div className="pl-cart-itemSide">
                    <div className="pl-cart-itemPrice">{formatIDR(subtotal)}</div>

                    <button
                      type="button"
                      className="pl-cart-delBtn"
                      aria-label="Delete"
                      onClick={() => setItemDeleted(true)}
                    >
                      Delete
                    </button>

                    <div className="pl-cart-qty" aria-label="Quantity">
                      <button
                        type="button"
                        className="pl-cart-qtyBtn"
                        aria-label="Decrease"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                      >
                        −
                      </button>
                      <div className="pl-cart-qtyVal" aria-label="Quantity value">
                        {qty}
                      </div>
                      <button
                        type="button"
                        className="pl-cart-qtyBtn"
                        aria-label="Increase"
                        onClick={() => setQty((q) => q + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="pl-cart-addons">
                {[
                  { title: 'Trade In', desc: 'Lakukan tukar tambah & dapatkan diskon tambahan untuk pesanan Anda' },
                  { title: 'Samsung Care+', desc: 'Tambah Perlindungan Ekstra' },
                  { title: 'Produk Tambahan', desc: 'Dapatkan promo untuk produk pilihan tertentu' },
                  { title: 'Exclusive Offer', desc: 'Dapatkan ekstra poin hingga 5%' },
                ].map((a) => (
                  <div key={a.title} className="pl-cart-addon">
                    <div>
                      <div className="pl-cart-addonTitle">{a.title}</div>
                      <div className="pl-cart-addonDesc">{a.desc}</div>
                    </div>
                    <button type="button" className="pl-cart-addonBtn">
                      Tambah
                    </button>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 18 }}>
                <Link href="/" className="btn-outline-custom">
                  Lanjut berbelanja
                </Link>
              </div>
            </section>

            <aside className="pl-cart-right">
              <div className="pl-cart-card">
                <div className="pl-cart-voucherRow">
                  <div className="pl-cart-voucher">
                    <div className="pl-cart-voucherLabel">Voucher</div>
                    <input className="pl-cart-input" placeholder="Masukkan kode voucher" />
                  </div>
                  <button type="button" className="pl-cart-applyBtn">
                    Gunakan
                  </button>
                </div>

                <div className="pl-cart-sumTitle">Ringkasan</div>
                <div className="pl-cart-sumRow">
                  <span>Subtotal</span>
                  <strong>{formatIDR(subtotal)}</strong>
                </div>
                <div className="pl-cart-divider" />
                <div className="pl-cart-totalRow">
                  <span>Total</span>
                  <strong>{formatIDR(total)}</strong>
                </div>

                <div className="pl-cart-checkoutNote">Masuk & bergabung untuk mendapatkan poin rewards.</div>

                <Link href="/login" className="pl-cart-primaryBtn">
                  Lanjut ke pembayaran
                </Link>

                <div className="pl-cart-mini">
                  <div>Gratis pengiriman</div>
                  <div>Cicilan 0%</div>
                  <div>Cicilan tanpa kartu</div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="pl-cartReco">
        <div className="container">
          <h2 className="pl-cartReco-title">Anda mungkin juga suka</h2>
          <div className="pl-cartReco-sub">{`Slide ${activeSlide + 1} of ${slides.length}`}</div>

          <div className="pl-cartReco-grid" aria-label="Recommendations">
            <div className="pl-cartReco-viewport">
              <div className="pl-cartReco-track" style={{ transform: `translateX(-${activeSlide * 100}%)` }}>
                {slides.map((s) => (
                  <div key={s.id} className="pl-cartReco-slide">
                    <div className="pl-cartReco-card">
                      <button type="button" className="pl-cartReco-wish" aria-label="Tambah ke Wishlist">
                        ♡
                      </button>

                      <div className="pl-cartReco-img" aria-label="Image area" />

                      <div className="pl-cartReco-name">{s.name}</div>

                      <div className="pl-cartReco-variants" aria-label="Select variant color">
                        {Array.from({ length: 4 }).map((_, i) => (
                          <button
                            key={i}
                            type="button"
                            className={`pl-cartReco-dot ${i === 0 ? 'active' : ''}`}
                            aria-label={`Color ${i + 1}`}
                          />
                        ))}
                      </div>

                      <div className="pl-cartReco-price">{s.price}</div>
                      <button type="button" className="pl-cartReco-addBtn">
                        Tambahkan ke troli
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pl-cartReco-dots" aria-label="Slider dots">
              {slides.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`pl-cartReco-dotNav ${activeSlide === s.id ? 'active' : ''}`}
                  onClick={() => setActiveSlide(s.id)}
                  aria-label={`Go to slide ${s.id + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="pl-cartPay">
            <div className="pl-cartPay-title">Jenis pembayaran yang didukung</div>
            <div className="pl-cartPay-logos" aria-label="Payment methods">
              {['Visa', 'Mastercard', 'Kredivo', 'GoPay', 'Home Credit', 'Indodana', 'ShopeePay'].map((p) => (
                <span key={p} className="pl-cartPay-pill">
                  {p}
                </span>
              ))}
            </div>

            <div className="pl-cartPay-foot">
              <p>
                Hanya pembayaran dengan opsi yang tersedia yang dapat digunakan untuk berbelanja di Samsung
                Estore. Silakan cek FAQ Samsung Estore untuk informasi lebih lanjut.
              </p>
              <p style={{ marginBottom: 0 }}>
                Dengan melakukan pembelian, Anda telah setuju dengan syarat dan ketentuan, serta Anda bersedia
                apabila kami dapat menggunakan data pribadi Anda sesuai dengan kebijakan yang berlaku.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

