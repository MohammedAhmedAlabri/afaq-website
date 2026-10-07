import { SITE } from '@/lib/site';

export default function manifest() {
  return {
    name: `${SITE.name} | ${SITE.nameEn}`,
    short_name: SITE.name,
    description: SITE.description,
    lang: 'ar',
    dir: 'rtl',
    start_url: '/',
    display: 'standalone',
    background_color: SITE.themeColor,
    theme_color: SITE.themeColor,
  };
}
