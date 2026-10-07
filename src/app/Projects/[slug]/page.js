import { notFound } from 'next/navigation';
import ProjectClient from './ProjectClient';
import JsonLd from '@/components/JsonLd';
import { getAllProjects, getProjectBySlug, first } from '@/lib/projects';
import { SITE, absoluteUrl, socialMeta, toMetaDescription } from '@/lib/site';

export const revalidate = 3600;

// Pre-render every project at build; new slugs are rendered on first request (dynamicParams default).
export async function generateStaticParams() {
  const games = await getAllProjects();
  return games.map((g) => ({ slug: g.slug }));
}

// Best preview image: wide card art, then a screenshot, then the logo.
const pickImage = (game) => first(game.Cardbackground) || first(game.Screenshot) || first(game.Logo);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const game = await getProjectBySlug(slug);

  if (!game) {
    return { title: 'مشروع غير موجود', robots: { index: false, follow: false } };
  }

  const title = `تحميل تعريب ${game.EnName} (${game.ArName})`;
  const description = toMetaDescription(
    game.Description || `حمّل تعريب ${game.ArName} (${game.EnName}) من فريق ${SITE.name} مع شرح طريقة التثبيت.`
  );
  const path = `/Projects/${game.slug}`;
  const image = pickImage(game);

  return {
    title,
    description,
    keywords: [
      game.ArName, game.EnName, `تعريب ${game.ArName}`, `تعريب ${game.EnName}`,
      `تحميل تعريب ${game.EnName}`, game.Platform, 'تعريب ألعاب', SITE.name,
    ].filter(Boolean),
    alternates: { canonical: path },
    ...socialMeta({
      title: `${title} | ${SITE.name}`,
      description,
      path,
      images: image ? [image] : undefined,
    }),
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const game = await getProjectBySlug(slug);
  // A real 404 status (not a soft 404) so Google drops removed projects from the index.
  if (!game) notFound();

  const path = `/Projects/${game.slug}`;
  const image = pickImage(game);
  const description = toMetaDescription(game.Description, 300);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': absoluteUrl(path),
        url: absoluteUrl(path),
        name: `تحميل تعريب ${game.EnName} (${game.ArName})`,
        description,
        inLanguage: 'ar',
        isPartOf: { '@id': absoluteUrl('/#website') },
        ...(game.ReleaseDate ? { datePublished: game.ReleaseDate } : {}),
        ...(image ? { primaryImageOfPage: { '@type': 'ImageObject', url: image } } : {}),
        about: {
          '@type': 'VideoGame',
          name: game.EnName,
          alternateName: game.ArName,
          ...(game.Platform ? { gamePlatform: game.Platform } : {}),
          ...(game.Year ? { datePublished: String(game.Year) } : {}),
          ...(image ? { image } : {}),
          inLanguage: 'ar',
        },
        publisher: { '@id': absoluteUrl('/#organization') },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: SITE.name, item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'المشاريع', item: absoluteUrl('/Projects') },
          { '@type': 'ListItem', position: 3, name: game.ArName, item: absoluteUrl(path) },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <ProjectClient initialGame={game} />
    </>
  );
}
