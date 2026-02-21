import { createClient } from '@supabase/supabase-js'

const deviceId = localStorage.getItem('device_id') ?? ''

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY,
  {
    global: {
      headers: { 'x-device-id': deviceId },
    },
  }
)
