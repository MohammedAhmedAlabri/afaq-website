import HomeClient from './HomeClient';
import { getProjectsByIds } from '@/lib/projects';

// Re-generate at most once an hour; new projects show up without a redeploy.
export const revalidate = 3600;

// ─── Featured IDs — edit this array to change which 4 games appear ────────────
const FEATURED_IDS = [2, 12, 13, 1];

export default async function Page() {
  const rows = await getProjectsByIds(FEATURED_IDS);
  const featuredGames = FEATURED_IDS.map((id) => ({
    id,
    game: rows.find((g) => g.id === id) ?? null,
  }));

  return <HomeClient featuredGames={featuredGames} />;
}
