import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import ScrollMotion from '@/components/ScrollMotion';
import { site } from '@/lib/site';
import './globals.css';

const anek = localFont({ src: '../assets/fonts/anek-latin.woff2', variable: '--font-anek', weight: '100 800', declarations: [{ prop: 'font-stretch', value: '75% 125%' }], display: 'swap' });
const b612 = localFont({ src: '../assets/fonts/b612-mono-700.woff2', variable: '--font-mono', weight: '700', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Ariraj Consultancy | Visa consultants in Vadodara', template: '%s | Ariraj Consultancy' },
  description: site.description,
  openGraph: { type: 'website', siteName: site.name, locale: 'en_IN' },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#0a62cf' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: site.name,
  url: site.url,
  telephone: site.phone.label,
  email: site.email,
  address: { '@type': 'PostalAddress', streetAddress: '204, Harmony Complex, Nutan Bharat Society, opp. M.K. High School, Alkapuri', addressLocality: 'Vadodara', addressRegion: 'Gujarat', postalCode: '390006', addressCountry: 'IN' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${anek.variable} ${b612.variable}`}>
      <body id="top">
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ScrollMotion />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
