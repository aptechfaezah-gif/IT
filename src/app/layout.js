import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';
import '@/components/Navbar.css';
import ConditionalNavbar from '@/components/ConditionalNavbar';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import Preloader from '@/components/Preloader';

export const metadata = {
  title: {
    default: 'Jarries — Premium IT Solutions & Software Development',
    template: '%s | Jarries',
  },
  description:
    'Jarries is a leading IT services and software development company offering web development, mobile apps, ERP solutions, UI/UX design, and digital marketing.',
  keywords: [
    'IT services',
    'software development',
    'web development',
    'mobile app development',
    'ERP solutions',
    'UI UX design',
    'digital marketing',
    'IT consulting',
  ],
  authors: [{ name: 'Jarries' }],
  creator: 'Jarries',
  publisher: 'Jarries',
  metadataBase: new URL('https://jarriessoftware.com'),
  openGraph: {
    title: 'Jarries — Premium IT Solutions & Software Development',
    description:
      'We build digital solutions that drive growth. Web development, mobile apps, ERP, and more.',
    url: 'https://jarriessoftware.com',
    siteName: 'Jarries',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jarries — Premium IT Solutions & Software Development',
    description:
      'We build digital solutions that drive growth. Web development, mobile apps, ERP, and more.',
    creator: '@jarriessoftware',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/images/favicon.ico" />
      </head>
      <body>
        <Preloader />
        <ConditionalNavbar />
        <main className="page-wrapper">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}