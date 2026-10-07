import AboutClient from './AboutClient';
import JsonLd from '@/components/JsonLd';
import { SITE, absoluteUrl, socialMeta } from '@/lib/site';

const title = 'من نحن وتواصل معنا';
const description =
  'تعرّف على فريق آفاق التعريب: رسالتنا ورؤيتنا وخدماتنا في تعريب الألعاب (ترجمة النصوص، تعريب الصور، دعم الخطوط)، وتواصل معنا لاقتراح لعبة أو التعاون.';

export const metadata = {
  title,
  description,
  alternates: { canonical: '/Aboutus' },
  ...socialMeta({ title: `${title} | ${SITE.name}`, description, path: '/Aboutus' }),
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      '@id': absoluteUrl('/Aboutus'),
      url: absoluteUrl('/Aboutus'),
      name: `${SITE.name} | ${title}`,
      description,
      inLanguage: 'ar',
      isPartOf: { '@id': absoluteUrl('/#website') },
      about: { '@id': absoluteUrl('/#organization') },
    },
    {
      '@type': 'ContactPage',
      url: absoluteUrl('/Aboutus#contact'),
      name: 'تواصل مع آفاق التعريب',
      inLanguage: 'ar',
      isPartOf: { '@id': absoluteUrl('/#website') },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: SITE.name, item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'من نحن', item: absoluteUrl('/Aboutus') },
      ],
    },
  ],
};

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <AboutClient />
    </>
  );
}
