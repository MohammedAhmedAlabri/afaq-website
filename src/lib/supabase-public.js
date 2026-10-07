import { createClient } from '@supabase/supabase-js';

// Cookie-less, read-only client for server components, metadata, sitemap.
// Not using the cookie-based SSR client keeps the pages statically cacheable (ISR).
export function createPublicClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    { auth: { persistSession: false, autoRefreshToken: false } }
  );
}
