'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { FaRegUser, FaSearch, FaShoppingCart } from 'react-icons/fa';
import './ProductsNavbar.css';

const links = [
  { href: '/', label: 'HOME' },
  { href: '/services', label: 'SERVICES' },
  { href: '/portfolio', label: 'PORTFOLIO' },
  { href: '/blog', label: 'BLOG' },
  { href: '/contact', label: 'CONTACT' },
];

export default function ProductsNavbar() {
  const pathname = usePathname();
  const router = useRouter();

  const prefetchHref = (href) => {
    if (!href || typeof href !== 'string') return;
    if (!href.startsWith('/')) return;
    router.prefetch(href);
  };

  return (
    <header className="pnav">
      <div className="container">
        <div className="pnav-inner">
          <Link href="/" className="pnav-brand" aria-label="Brand">
            <span className="pnav-mark">J</span>
            <span className="pnav-brandText">Jarries</span>
          </Link>

          <nav className="pnav-links" aria-label="Products nav">
            {links.map((l, i) => (
              <Link
                key={`${l.label}-${i}`}
                href={l.href}
                className={`pnav-link ${pathname === l.href ? 'active' : ''}`}
                prefetch
                onMouseEnter={() => prefetchHref(l.href)}
                onFocus={() => prefetchHref(l.href)}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="pnav-actions">
            <Link
              href="/login"
              className="pnav-actionLink"
              prefetch
              onMouseEnter={() => prefetchHref('/login')}
              onFocus={() => prefetchHref('/login')}
            >
              LOGIN
            </Link>
            <Link
              href="/daftar"
              className="pnav-actionLink"
              prefetch
              onMouseEnter={() => prefetchHref('/daftar')}
              onFocus={() => prefetchHref('/daftar')}
            >
              DAFTAR ↗
            </Link>
            <button type="button" className="pnav-iconBtn" aria-label="Search">
              <FaSearch />
            </button>
            <button type="button" className="pnav-iconBtn" aria-label="Cart">
              <FaShoppingCart />
            </button>
            <Link
              href="/account"
              className="pnav-iconBtn"
              aria-label="Account"
              prefetch
              onMouseEnter={() => prefetchHref('/account')}
              onFocus={() => prefetchHref('/account')}
            >
              <FaRegUser />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

