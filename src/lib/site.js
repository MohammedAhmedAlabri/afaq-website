// Single source of truth for everything SEO-related (URLs, brand, socials).
export const SITE = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://arhorizons.com').replace(/\/$/, ''),
  name: 'آفاق التعريب',
  nameEn: 'Arabization Horizons',
  title: 'آفاق التعريب | فريق تعريب ألعاب عربي',
  description:
    'آفاق التعريب فريق عربي متخصص في تعريب الألعاب الإلكترونية. حمّل تعريبات عربية لأشهر الألعاب مثل Silent Hill 2 وThe Walking Dead وRed Dead Redemption مع شرح طريقة التثبيت.',
  locale: 'ar_SA',
  themeColor: '#1B3C53',
  ogImage:
    'https://res.cloudinary.com/dwq2ww9oc/image/upload/w_1200,h_630,c_fill/v1779386166/banner_ntyzdg.webp',
  logo: '/pics/logo.png',
  socials: [
    'https://www.youtube.com/@Arabization-Horizons',
    'https://x.com/ArabizaHorizons',
    'https://www.facebook.com/people/%D8%A2%D9%81%D8%A7%D9%82-%D8%A7%D9%84%D8%AA%D8%B9%D8%B1%D9%8A%D8%A8-Arabization-Horizons/61560317938219/',
    'https://discord.gg/vVk86U7Yjk',
  ],
};

export const absoluteUrl = (path = '/') => `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`;

// Collapse whitespace and cut at a word boundary so meta descriptions stay under ~160 chars.
export function toMetaDescription(text, max = 155) {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), max - 25))}…`;
}

// Shared Open Graph / Twitter defaults. Next replaces (not merges) these per page,
// so each page spreads them in explicitly.
export function socialMeta({ title, description, path, images, type = 'website' }) {
  const imgs = (images?.length ? images : [SITE.ogImage]).map((url) => ({ url }));
  return {
    openGraph: {
      title,
      description,
      url: absoluteUrl(path),
      siteName: SITE.name,
      locale: SITE.locale,
      type,
      images: imgs,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: imgs.map((i) => i.url),
    },
  };
}
