import Link from 'next/link';
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaGithub,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaArrowRight,
} from 'react-icons/fa';
import './Footer.css';

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/products', label: 'Products' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

const serviceLinks = [
  { href: '/service/web-development', label: 'Web Development' },
  { href: '/service/mobile-app-development', label: 'Mobile App Development' },
  { href: '/service/software-development', label: 'Software Development' },
  { href: '/service/erp-solutions', label: 'ERP Solutions' },
  { href: '/service/ui-ux-design', label: 'UI/UX Design' },
  { href: '/service/seo-digital-marketing', label: 'SEO & Digital Marketing' },
  { href: '/service/graphics-design', label: 'Graphics Design' },
  { href: '/service/it-consulting-and-strategy', label: 'IT Consulting & Strategy' },
];

const socialLinks = [
  { href: 'https://www.facebook.com/Jarriesweb/', label: 'Facebook', icon: FaFacebookF },
  { href: 'https://pk.linkedin.com/company/jarries', label: 'LinkedIn', icon: FaLinkedinIn },
  { href: 'https://www.instagram.com/jarriesdigitizeyourbrand/', label: 'Instagram', icon: FaInstagram },
];

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="row g-4">
          {/* Brand Column */}
          <div className="col-lg-4 col-md-6">
            <div className="footer-brand">
              <Link href="/" className="footer-logo">
                <img
                  className="footer-logo-img"
                  src="/images/navbar-logo.png"
                  alt="Jarries Web and IT Solutions Provider"
                />
              </Link>
              <p className="footer-brand-desc">
                Jarries IT software company is a leading IT services and software development company.
                We help businesses transform their digital presence with innovative
                technology solutions.
              </p>
              <div className="footer-social">
                {socialLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      className="social-link"
                      aria-label={item.label}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icon />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="footer-link">
                    <FaArrowRight className="footer-link-icon" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="col-lg-3 col-md-6">
            <h4 className="footer-heading">Our Services</h4>
            <ul className="footer-links">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="footer-link">
                    <FaArrowRight className="footer-link-icon" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-lg-3 col-md-6">
            <h4 className="footer-heading">Contact Info</h4>
            <ul className="footer-contact">
              <li>
                <FaMapMarkerAlt className="footer-contact-icon" />
                <span>
                  A91, Anwar-e-Ibrahim Society, Shah Faisal Town, Karachi 75200
                </span>
              </li>
              <li>
                <FaPhoneAlt className="footer-contact-icon" />
                <span>+92 21 34492242</span>
              </li>
              <li>
                <FaEnvelope className="footer-contact-icon" />
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=info%40jarries.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'inherit', textDecoration: 'none' }}
                >
                  info@jarries.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="footer-copyright">
                © {new Date().getFullYear()} Jarries IT software company. All rights reserved.
              </p>
            </div>
            <div className="col-md-6 text-md-end">
              <div className="footer-bottom-links">
                <Link href="/privacy-policy">Privacy Policy</Link>
                <Link href="/terms-of-service">Terms of Service</Link>
                <Link href="/cookies">Cookies</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}