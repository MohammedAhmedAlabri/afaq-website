import { createClient } from '@/utils/Superbase/client'

export async function trackDownload(projectId, platform, gameName) {
  const supabase = createClient()
  const { error } = await supabase
    .from('download_events')
    .insert({
      project_id: projectId,
      platform:   platform,
      game_name:  gameName,          // ← add this
    })

  if (error) console.error('Download tracking failed:', error.message)
}