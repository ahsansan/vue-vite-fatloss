<script setup>
import { ref } from 'vue'
import { useCheatMeal } from '../composables/useCheatMeal.js'

const { totalCount, consecutiveStreak, streakStatus, streakMessage, addCheatMeal } = useCheatMeal()

const showNote = ref(false)
const noteText = ref('')

async function handleAdd() {
  await addCheatMeal(noteText.value)
  noteText.value = ''
  showNote.value = false
}
</script>

<template>
  <section class="section-card">
    <div class="cheat-header">
      <h2 class="section-title">🍔 Cheat Meal</h2>
      <span class="total-count">{{ totalCount }}x total</span>
    </div>

    <div class="streak-box" :class="streakStatus">
      <span class="streak-number">{{ consecutiveStreak }}</span>
      <span class="streak-label">hari berturut-turut</span>
      <p class="streak-msg">{{ streakMessage }}</p>
    </div>

    <div class="rules">
      <div class="rule" :class="{ active: consecutiveStreak < 2 }">
        <span>1 cheat</span><span>Bukan gagal ✓</span>
      </div>
      <div class="rule" :class="{ active: consecutiveStreak === 2 }">
        <span>2 berturut-turut</span><span>Mulai rusak ⚡</span>
      </div>
      <div class="rule" :class="{ active: consecutiveStreak >= 3 }">
        <span>3 berturut-turut</span><span>Pola balik ke awal ✗</span>
      </div>
    </div>

    <div v-if="showNote" class="note-input">
      <input
        v-model="noteText"
        type="text"
        placeholder="Makan apa? (opsional)"
        class="note-field"
      />
      <div class="note-actions">
        <button class="btn-cancel" @click="showNote = false">Batal</button>
        <button class="btn-cheat" @click="handleAdd">+ Catat</button>
      </div>
    </div>
    <button v-else class="add-cheat-btn" @click="showNote = true">
      + Cheat Meal Hari Ini
    </button>
  </section>
</template>

<style scoped>
.section-card {
  background: #1e293b;
  border-radius: 14px;
  padding: 16px 18px;
  margin-bottom: 12px;
}

.cheat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #94a3b8;
  margin: 0;
}

.total-count {
  font-size: 12px;
  color: #64748b;
  background: #0f172a;
  padding: 2px 8px;
  border-radius: 99px;
}

.streak-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  border-radius: 10px;
  background: #0f172a;
  margin-bottom: 12px;
  text-align: center;
}

.streak-box.safe { border: 1px solid #166534; }
.streak-box.warning { border: 1px solid #854d0e; }
.streak-box.danger { border: 1px solid #7f1d1d; }

.streak-number {
  font-size: 36px;
  font-weight: 700;
  color: #e2e8f0;
  line-height: 1;
}

.streak-box.safe .streak-number { color: #4ade80; }
.streak-box.warning .streak-number { color: #fbbf24; }
.streak-box.danger .streak-number { color: #f87171; }

.streak-label {
  font-size: 12px;
  color: #64748b;
  margin-top: 2px;
}

.streak-msg {
  font-size: 13px;
  color: #94a3b8;
  margin: 8px 0 0;
}

.rules {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 14px;
}

.rule {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: #475569;
  padding: 8px 10px;
  border-radius: 8px;
  background: #0f172a;
  transition: all 0.2s;
}

.rule.active {
  color: #e2e8f0;
  background: #1e293b;
  border: 1px solid #334155;
}

.add-cheat-btn {
  width: 100%;
  padding: 12px;
  background: transparent;
  border: 1px dashed #475569;
  border-radius: 10px;
  color: #94a3b8;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.add-cheat-btn:hover {
  border-color: #f87171;
  color: #f87171;
}

.note-input {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.note-field {
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 8px;
  color: #e2e8f0;
  font-size: 14px;
  padding: 10px 12px;
  font-family: inherit;
  width: 100%;
  box-sizing: border-box;
}

.note-actions {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}

.btn-cancel {
  padding: 8px 16px;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 8px;
  color: #94a3b8;
  font-size: 14px;
  cursor: pointer;
}

.btn-cheat {
  padding: 8px 20px;
  background: #ef4444;
  border: none;
  border-radius: 8px;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}
</style>
