<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import ProgressBar from './components/ProgressBar.vue'
import ChecklistSection from './components/ChecklistSection.vue'
import DeviationForm from './components/DeviationForm.vue'
import CheatMealCounter from './components/CheatMealCounter.vue'
import NotificationPrompt from './components/NotificationPrompt.vue'
import { useChecklist } from './composables/useChecklist.js'
import { useCheatMeal } from './composables/useCheatMeal.js'
import { useProgress } from './composables/useProgress.js'
import { useNotifications } from './composables/useNotifications.js'

const { checklist, deviation, isLoading, loadToday, updateItem, saveDeviation } = useChecklist()
const { loadCheatMeals } = useCheatMeal()
const { currentDay, showStartModal, loadProgress, setStartDate } = useProgress()
const { scheduleLocalNotifications } = useNotifications()

// Gym day toggle (persisted in localStorage)
const isGymDay = ref(localStorage.getItem('is_gym_day_' + today()) === 'true')
function toggleGymDay() {
  isGymDay.value = !isGymDay.value
  localStorage.setItem('is_gym_day_' + today(), isGymDay.value)
}

function today() {
  return new Date().toLocaleDateString('en-CA')
}

// Checklist sections
const makanItems = [
  { key: 'makan_kurma', label: '3 kurma saja (tidak lebih)' },
  { key: 'makan_ayam', label: '3 potong ayam tanpa kulit' },
  { key: 'makan_telur', label: '5 telur' },
  { key: 'makan_nasi', label: 'Maksimal 1 centong nasi' },
  { key: 'makan_tidak_manis', label: 'Tidak minum manis' },
  { key: 'makan_tidak_gorengan', label: 'Tidak nambah gorengan' },
]

const airItems = [
  { key: 'air_2liter', label: 'Minum minimal 2–3 liter antara buka–sahur' },
]

const gymItems = [
  { key: 'gym_hadir', label: 'Datang ke gym (paling penting)' },
  { key: 'gym_durasi', label: '30–40 menit latihan' },
  { key: 'gym_4gerakan', label: '4 gerakan utama (squat / push / pull / shoulder)' },
]

const bodyweightItems = [
  { key: 'gym_bodyweight', label: '15 menit bodyweight di rumah' },
]

const recoveryItems = [
  { key: 'recovery_tidur', label: 'Tidur minimal 6 jam' },
  { key: 'recovery_no_scroll', label: 'Tidak begadang scrolling gak jelas' },
]

const monitoringItems = [
  { key: 'monitoring_timbang', label: 'Timbang berat 2x seminggu (pagi sebelum makan)' },
  { key: 'monitoring_lingkar', label: 'Ukur lingkar perut seminggu sekali' },
]

function handleChecklistUpdate(patch) {
  for (const [key, val] of Object.entries(patch)) {
    updateItem(key, val)
  }
}

// Start date modal
const startDateInput = ref(today())
async function confirmStartDate() {
  await setStartDate(startDateInput.value)
}

// Day change detection
let lastDay = today()
let dayCheckInterval = null

// Init
onMounted(async () => {
  await Promise.all([loadToday(), loadCheatMeals(), loadProgress()])

  if (Notification.permission === 'granted') {
    scheduleLocalNotifications()
  }

  dayCheckInterval = setInterval(() => {
    const newDay = today()
    if (newDay !== lastDay) {
      lastDay = newDay
      isGymDay.value = localStorage.getItem('is_gym_day_' + newDay) === 'true'
      loadToday()
    }
  }, 60_000)
})

onUnmounted(() => {
  clearInterval(dayCheckInterval)
})
</script>

<template>
  <div class="app">
    <!-- Start date modal -->
    <div v-if="showStartModal" class="modal-overlay">
      <div class="modal">
        <h2 class="modal-title">Kapan mulai program?</h2>
        <p class="modal-sub">Ini buat ngitung kamu udah di hari ke berapa.</p>
        <input
          v-model="startDateInput"
          type="date"
          class="date-input"
        />
        <button class="modal-btn" @click="confirmStartDate">Mulai 🔥</button>
      </div>
    </div>

    <header class="app-header">
      <div class="header-left">
        <h1 class="app-title">Cutting Ramadan</h1>
        <p class="app-date">{{ new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' }) }}</p>
      </div>
      <div class="target-badge">
        <span>🎯 74–75 kg</span>
      </div>
    </header>

    <main class="content" :class="{ loading: isLoading }">
      <NotificationPrompt />

      <ProgressBar :day="currentDay" :total-days="30" />

      <!-- Makan -->
      <ChecklistSection
        title="🌙 Makan"
        :items="makanItems"
        :model-value="checklist"
        @update:model-value="handleChecklistUpdate"
      />

      <!-- Air -->
      <ChecklistSection
        title="💧 Air"
        :items="airItems"
        :model-value="checklist"
        @update:model-value="handleChecklistUpdate"
      />

      <!-- Gym toggle -->
      <section class="section-card gym-toggle-card">
        <div class="gym-toggle-header">
          <h2 class="section-title">🏋️ Gym</h2>
          <button class="gym-toggle-btn" :class="{ active: isGymDay }" @click="toggleGymDay">
            {{ isGymDay ? 'Hari Gym ✓' : 'Gak Gym Hari Ini' }}
          </button>
        </div>
        <p class="gym-hint">
          {{ isGymDay ? 'Datang dulu. Sisanya tinggal ngikut.' : 'Gak sempat? 15 menit bodyweight cukup.' }}
        </p>
      </section>

      <ChecklistSection
        v-if="isGymDay"
        title="Di Gym"
        :items="gymItems"
        :model-value="checklist"
        @update:model-value="handleChecklistUpdate"
      />

      <ChecklistSection
        v-else
        title="Di Rumah"
        :items="bodyweightItems"
        :model-value="checklist"
        @update:model-value="handleChecklistUpdate"
      />

      <!-- Recovery -->
      <ChecklistSection
        title="😴 Recovery"
        :items="recoveryItems"
        :model-value="checklist"
        @update:model-value="handleChecklistUpdate"
      />

      <!-- Monitoring -->
      <ChecklistSection
        title="📏 Monitoring"
        :items="monitoringItems"
        :model-value="checklist"
        @update:model-value="handleChecklistUpdate"
      />

      <!-- Deviation -->
      <DeviationForm
        :saved-deviation="deviation"
        @save="saveDeviation"
      />

      <!-- Cheat meal -->
      <CheatMealCounter />

      <!-- Footer rule -->
      <div class="footer-rule">
        <p>Kalau melenceng, besok langsung balik jalur.</p>
        <p>Bukan <em>"yaudah sekalian aja"</em>.</p>
      </div>
    </main>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  background: #0f172a;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  padding: 20px;
}

.modal {
  background: #1e293b;
  border-radius: 18px;
  padding: 28px 24px;
  width: 100%;
  max-width: 360px;
  text-align: center;
}

.modal-title {
  font-size: 20px;
  font-weight: 700;
  color: #e2e8f0;
  margin: 0 0 8px;
}

.modal-sub {
  font-size: 13px;
  color: #94a3b8;
  margin: 0 0 20px;
}

.date-input {
  width: 100%;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
  color: #e2e8f0;
  font-size: 16px;
  padding: 12px;
  box-sizing: border-box;
  margin-bottom: 16px;
  text-align: center;
}

.modal-btn {
  width: 100%;
  padding: 14px;
  background: #22c55e;
  border: none;
  border-radius: 12px;
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
}

.app-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 20px 16px 12px;
  border-bottom: 1px solid #1e293b;
}

.app-title {
  font-size: 18px;
  font-weight: 700;
  color: #e2e8f0;
  margin: 0 0 2px;
}

.app-date {
  font-size: 12px;
  color: #64748b;
  margin: 0;
  text-transform: capitalize;
}

.target-badge {
  font-size: 12px;
  color: #38bdf8;
  background: #0c2a3b;
  padding: 4px 10px;
  border-radius: 99px;
  white-space: nowrap;
}

.content {
  padding: 14px 16px 40px;
  max-width: 480px;
  margin: 0 auto;
  transition: opacity 0.2s;
}

.content.loading {
  opacity: 0.5;
  pointer-events: none;
}

.section-card {
  background: #1e293b;
  border-radius: 14px;
  padding: 16px 18px;
  margin-bottom: 12px;
}

.gym-toggle-card {
  margin-bottom: 8px;
}

.gym-toggle-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #94a3b8;
  margin: 0;
}

.gym-toggle-btn {
  font-size: 12px;
  font-weight: 600;
  padding: 5px 12px;
  border-radius: 99px;
  border: 1px solid #334155;
  background: #0f172a;
  color: #64748b;
  cursor: pointer;
  transition: all 0.2s;
}

.gym-toggle-btn.active {
  background: #14532d;
  border-color: #166534;
  color: #4ade80;
}

.gym-hint {
  font-size: 12px;
  color: #64748b;
  margin: 0;
}

.footer-rule {
  text-align: center;
  padding: 16px;
  color: #475569;
  font-size: 13px;
  line-height: 1.8;
}

.footer-rule em {
  color: #94a3b8;
}
</style>
