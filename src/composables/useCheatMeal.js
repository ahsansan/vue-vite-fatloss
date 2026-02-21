import { ref, computed } from 'vue'
import { supabase } from '../lib/supabase.js'
import { useDeviceId } from './useDeviceId.js'

const cheatMeals = ref([]) // array of { id, cheat_date, note }

const totalCount = computed(() => cheatMeals.value.length)

const consecutiveStreak = computed(() => {
  if (!cheatMeals.value.length) return 0

  const dates = [...new Set(cheatMeals.value.map((c) => c.cheat_date))].sort().reverse()
  if (!dates.length) return 0

  let streak = 1
  for (let i = 1; i < dates.length; i++) {
    const prev = new Date(dates[i - 1])
    const curr = new Date(dates[i])
    const diff = (prev - curr) / (1000 * 60 * 60 * 24)
    if (diff === 1) streak++
    else break
  }
  return streak
})

const streakStatus = computed(() => {
  const s = consecutiveStreak.value
  if (s >= 3) return 'danger'
  if (s === 2) return 'warning'
  return 'safe'
})

const streakMessage = computed(() => {
  const s = consecutiveStreak.value
  if (s >= 3) return 'Pola balik ke awal. Reset sekarang.'
  if (s === 2) return 'Mulai rusak. Stop sebelum parah.'
  if (s === 1) return 'Sekali, bukan gagal. Besok balik jalur.'
  return 'Masih aman. Jaga terus.'
})

async function loadCheatMeals() {
  const { deviceId } = useDeviceId()
  const { data } = await supabase
    .from('cheat_meals')
    .select('id, cheat_date, note')
    .eq('device_id', deviceId)
    .order('cheat_date', { ascending: false })

  if (data) cheatMeals.value = data
}

async function addCheatMeal(note = '') {
  const { deviceId } = useDeviceId()
  const today = new Date().toLocaleDateString('en-CA')

  const { data, error } = await supabase
    .from('cheat_meals')
    .insert({ device_id: deviceId, cheat_date: today, note })
    .select()
    .single()

  if (data) cheatMeals.value.unshift(data)
}

export function useCheatMeal() {
  return {
    cheatMeals,
    totalCount,
    consecutiveStreak,
    streakStatus,
    streakMessage,
    loadCheatMeals,
    addCheatMeal,
  }
}
