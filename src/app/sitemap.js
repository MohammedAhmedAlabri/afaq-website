import { getAllProjects } from '@/lib/projects';
import { absoluteUrl } from '@/lib/site';

export const revalidate = 3600;

export default async function sitemap() {
  const games = await getAllProjects();
  const latest = games.length ? new Date(games[0].ReleaseDate) : undefined;

  return [
    { url: absoluteUrl('/'), lastModified: latest, changeFrequency: 'weekly', priority: 1 },
    { url: absoluteUrl('/Projects'), lastModified: latest, changeFrequency: 'weekly', priority: 0.9 },
    { url: absoluteUrl('/Aboutus'), changeFrequency: 'yearly', priority: 0.5 },
    ...games.map((g) => ({
      url: absoluteUrl(`/Projects/${g.slug}`),
      lastModified: g.ReleaseDate ? new Date(g.ReleaseDate) : undefined,
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
  ];
}
