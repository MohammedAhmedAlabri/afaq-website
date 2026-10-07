import { cache } from 'react';
import { createPublicClient } from '@/lib/supabase-public';

// Wrapped in React cache() so generateMetadata and the page share one query per request.
export const getProjectBySlug = cache(async (slug) => {
  try {
    const { data, error } = await createPublicClient()
      .from('Projects')
      .select('*')
      .eq('slug', slug)
      .maybeSingle();
    if (error) return null;
    return data ?? null;
  } catch {
    return null;
  }
});

export const getAllProjects = cache(async () => {
  try {
    const { data, error } = await createPublicClient()
      .from('Projects')
      .select('*')
      .order('ReleaseDate', { ascending: false });
    if (error) return [];
    return data ?? [];
  } catch {
    return [];
  }
});

export const getProjectsByIds = cache(async (ids) => {
  try {
    const { data, error } = await createPublicClient()
      .from('Projects')
      .select('id, EnName, ArName, Cardbackground, ReleaseDate, Logo, slug')
      .in('id', ids);
    if (error) return [];
    return data ?? [];
  } catch {
    return [];
  }
});

export const first = (v) => (Array.isArray(v) ? v[0] : v) || null;
