import ProjectsClient from './ProjectsClient';
import JsonLd from '@/components/JsonLd';
import { getAllProjects } from '@/lib/projects';
import { SITE, absoluteUrl, socialMeta } from '@/lib/site';

export const revalidate = 3600;

const title = 'مشاريع تعريب الألعاب';
const description =
  'تصفح جميع تعريبات آفاق التعريب: قائمة كاملة بالألعاب المعرّبة مع لقطات الشاشة وروابط التحميل وشرح التثبيت لكل لعبة.';

export const metadata = {
  title,
  description,
  // Query strings like ?filter=… are views of the same page, so they all canonicalize here.
  alternates: { canonical: '/Projects' },
  ...socialMeta({ title: `${title} | ${SITE.name}`, description, path: '/Projects' }),
};

export default async function Page() {
  const games = await getAllProjects();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': absoluteUrl('/Projects'),
        url: absoluteUrl('/Projects'),
        name: title,
        description,
        inLanguage: 'ar',
        isPartOf: { '@id': absoluteUrl('/#website') },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: games.length,
          itemListElement: games.map((g, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: absoluteUrl(`/Projects/${g.slug}`),
            name: `${g.ArName} (${g.EnName})`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: SITE.name, item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'المشاريع', item: absoluteUrl('/Projects') },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <ProjectsClient games={games} />
      {/* The grid is paginated; this keeps every project one crawlable link away. */}
      <nav aria-label="فهرس المشاريع" className="sr-only">
        <ul>
          {games.map((g) => (
            <li key={g.id}>
              <a href={`/Projects/${g.slug}`}>{`تعريب ${g.ArName} - ${g.EnName}`}</a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
