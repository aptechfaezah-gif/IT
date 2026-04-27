'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaChevronDown } from 'react-icons/fa';
import QuoteModal from './QuoteModal';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/products', label: 'Products' },
  {
    href: '/services',
    label: 'Services',
    dropdown: [
      { href: '/service/web-development', label: 'Web Development' },
      { href: '/service/mobile-app-development', label: 'Mobile App Development' },
      { href: '/service/software-development', label: 'Software Development' },
      { href: '/service/erp-solutions', label: 'ERP Solutions' },
      { href: '/service/ui-ux-design', label: 'UI/UX Design' },
      { href: '/service/seo-digital-marketing', label: 'SEO & Digital Marketing' },
      { href: '/service/graphics-design', label: 'Graphics Design' },
      { href: '/service/it-consulting-and-strategy', label: 'IT Consulting & Strategy' },
    ],
  },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const prefetchHref = (href) => {
    if (!href || typeof href !== 'string') return;
    if (!href.startsWith('/')) return;
    router.prefetch(href);
  };

  useEffect(() => {
    let raf = 0;

    const isMobile = () => window.matchMedia('(max-width: 991px)').matches;

    const update = () => {
      if (isMobile()) {
        // Mobile browsers can cause scrollY jitter; keep navbar stable.
        setScrolled(true);
        return;
      }
      setScrolled(window.scrollY > 50);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    const onResize = () => update();

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
    setQuoteOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <motion.nav
      className={`navbar-custom ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="container">
        <div className="navbar-inner">
          <Link href="/" className="navbar-brand">
            <img
              className="navbar-logo"
              src="/images/navbar-logo.png"
              alt="Jarries Web and IT Solutions Provider"
            />
          </Link>

          <div className="navbar-links-desktop">
            {navLinks.map((link) => (
              <div
                key={link.href}
                className={`nav-item-wrapper ${link.dropdown ? 'has-dropdown' : ''}`}
                onMouseEnter={() => link.dropdown && setDropdownOpen(true)}
                onMouseLeave={() => link.dropdown && setDropdownOpen(false)}
              >
                <Link
                  href={link.href}
                  className={`nav-link-custom ${
                    pathname === link.href ||
                    (link.href !== '/' && pathname.startsWith(link.href))
                      ? 'active'
                      : ''
                  }`}
                  prefetch
                  onMouseEnter={() => prefetchHref(link.href)}
                  onFocus={() => prefetchHref(link.href)}
                >
                  {link.label}
                  {link.dropdown && <FaChevronDown className="dropdown-arrow" />}
                </Link>

                {link.dropdown && (
                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        className="dropdown-menu-custom"
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                      >
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={`dropdown-item-custom ${
                              pathname === item.href ? 'active' : ''
                            }`}
                            prefetch
                            onMouseEnter={() => prefetchHref(item.href)}
                            onFocus={() => prefetchHref(item.href)}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </div>

          <div className="navbar-actions">
            <button
              type="button"
              className="btn-primary-custom navbar-cta"
              onClick={() => setQuoteOpen(true)}
            >
              Get a Quote
            </button>
            <button
              className="mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            <div className="mobile-menu-inner">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    className={`mobile-nav-link ${pathname === link.href ? 'active' : ''}`}
                    prefetch
                    onTouchStart={() => prefetchHref(link.href)}
                  >
                    {link.label}
                  </Link>
                  {link.dropdown && (
                    <div className="mobile-dropdown">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="mobile-dropdown-item"
                          prefetch
                          onTouchStart={() => prefetchHref(item.href)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
              <button
                type="button"
                className="btn-primary-custom mobile-cta"
                onClick={() => setQuoteOpen(true)}
              >
                Get a Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </motion.nav>
  );
}