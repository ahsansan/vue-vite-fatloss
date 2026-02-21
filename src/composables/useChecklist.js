import { ref } from 'vue'
import { supabase } from '../lib/supabase.js'
import { useDeviceId } from './useDeviceId.js'

const INITIAL_CHECKLIST = {
  makan_kurma: false,
  makan_ayam: false,
  makan_telur: false,
  makan_nasi: false,
  makan_tidak_manis: false,
  makan_tidak_gorengan: false,
  air_2liter: false,
  gym_hadir: false,
  gym_durasi: false,
  gym_4gerakan: false,
  gym_bodyweight: false,
  recovery_tidur: false,
  recovery_no_scroll: false,
  monitoring_timbang: false,
  monitoring_lingkar: false,
}

const checklist = ref({ ...INITIAL_CHECKLIST })
const deviation = ref('')
const isLoading = ref(false)

function todayStr() {
  return new Date().toLocaleDateString('en-CA')
}

let debounceTimer = null

async function loadToday() {
  const { deviceId } = useDeviceId()
  isLoading.value = true
  const { data, error } = await supabase
    .from('daily_logs')
    .select('checklist, deviation')
    .eq('device_id', deviceId)
    .eq('log_date', todayStr())
    .maybeSingle()

  if (data) {
    checklist.value = { ...INITIAL_CHECKLIST, ...data.checklist }
    deviation.value = data.deviation ?? ''
  } else {
    checklist.value = { ...INITIAL_CHECKLIST }
    deviation.value = ''
  }
  isLoading.value = false
}

function updateItem(key, value) {
  checklist.value[key] = value
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(persist, 800)
}

async function persist() {
  const { deviceId } = useDeviceId()
  await supabase.from('daily_logs').upsert(
    {
      device_id: deviceId,
      log_date: todayStr(),
      checklist: checklist.value,
    },
    { onConflict: 'device_id,log_date' }
  )
}

async function saveDeviation(text) {
  const { deviceId } = useDeviceId()
  deviation.value = text
  await supabase.from('daily_logs').upsert(
    {
      device_id: deviceId,
      log_date: todayStr(),
      deviation: text,
      checklist: checklist.value,
    },
    { onConflict: 'device_id,log_date' }
  )
}

export function useChecklist() {
  return { checklist, deviation, isLoading, loadToday, updateItem, saveDeviation }
}
