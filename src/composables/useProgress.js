import { ref, computed } from 'vue'
import { supabase } from '../lib/supabase.js'
import { useDeviceId } from './useDeviceId.js'

const programStart = ref(null) // YYYY-MM-DD string
const showStartModal = ref(false)

const currentDay = computed(() => {
  if (!programStart.value) return 1
  const start = new Date(programStart.value)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  start.setHours(0, 0, 0, 0)
  const diff = Math.floor((today - start) / (1000 * 60 * 60 * 24)) + 1
  return Math.min(Math.max(diff, 1), 30)
})

async function loadProgress() {
  const { deviceId } = useDeviceId()

  // Try localStorage first (offline)
  const cached = localStorage.getItem('program_start')
  if (cached) {
    programStart.value = cached
  }

  // Sync with Supabase
  const { data } = await supabase
    .from('program_meta')
    .select('program_start')
    .eq('device_id', deviceId)
    .maybeSingle()

  if (data) {
    programStart.value = data.program_start
    localStorage.setItem('program_start', data.program_start)
  } else if (!cached) {
    // No start date set yet - show modal
    showStartModal.value = true
  }
}

async function setStartDate(dateStr) {
  const { deviceId } = useDeviceId()
  programStart.value = dateStr
  localStorage.setItem('program_start', dateStr)
  showStartModal.value = false

  await supabase.from('program_meta').upsert(
    { device_id: deviceId, program_start: dateStr },
    { onConflict: 'device_id' }
  )
}

export function useProgress() {
  return { programStart, currentDay, showStartModal, loadProgress, setStartDate }
}
