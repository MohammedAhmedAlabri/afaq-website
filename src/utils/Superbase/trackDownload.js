import { createClient } from '@/utils/Superbase/client'

export async function trackDownload(projectId, platform) {
      const supabase = createClient()
  const { error } = await supabase
    .from('download_events')
    .insert({ project_id: projectId, platform })
  
  if (error) console.error('Download tracking failed:', error.message)
}