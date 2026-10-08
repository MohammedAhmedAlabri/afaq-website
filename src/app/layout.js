import { IBM_Plex_Sans_Arabic } from 'next/font/google';
import "./globals.css";
import JsonLd from '@/components/JsonLd';
import { SITE, absoluteUrl, socialMeta } from '@/lib/site';

// Self-hosted by next/font: removes the render-blocking Google Fonts @import (better LCP/CLS).
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-plex-arabic',
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: SITE.themeColor,
};

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    'تعريب', 'تعريب ألعاب', 'تعريبات', 'تعريب ألعاب PC', 'تحميل تعريب',
    'آفاق التعريب', 'آفاق', 'Arabization Horizons', 'Afaq', 'Arabic game localization',
    'Arabic patch', 'تعريب The Walking Dead', 'تعريب The Wolf Among Us',
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: { canonical: '/' },
  formatDetection: { email: false, address: false, telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
    verification: {
    google: 'IzqU3hnxV4PfdV4iyxx33dvGNgKlAnvoW6ueqe_D4Uc',
  },
  ...socialMeta({ title: SITE.title, description: SITE.description, path: '/' }),
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': absoluteUrl('/#organization'),
      name: SITE.name,
      alternateName: [SITE.nameEn, 'Afaq'],
      url: SITE.url,
      logo: absoluteUrl(SITE.logo),
      description: SITE.description,
      sameAs: SITE.socials,
    },
    {
      '@type': 'WebSite',
      '@id': absoluteUrl('/#website'),
      url: SITE.url,
      name: SITE.name,
      alternateName: SITE.nameEn,
      inLanguage: 'ar',
      publisher: { '@id': absoluteUrl('/#organization') },
    },
  ],
};

// No dir on <html>: pages set direction per section, and a root dir="rtl" mirrors their flex layouts.
export default function RootLayout({ children }) {
  return (
    <html lang="ar" className={plexArabic.variable}>
      <body>
        <JsonLd data={organizationJsonLd} />
        {children}
      </body>
    </html>
  );
}
