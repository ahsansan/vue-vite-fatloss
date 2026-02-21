<script setup>
import { ref } from 'vue'

const props = defineProps({
  savedDeviation: { type: String, default: '' },
})

const emit = defineEmits(['save'])

const isOpen = ref(false)
const text = ref(props.savedDeviation)

function toggleOpen() {
  isOpen.value = !isOpen.value
  if (isOpen.value) text.value = props.savedDeviation
}

function save() {
  emit('save', text.value)
  isOpen.value = false
}
</script>

<template>
  <section class="section-card">
    <button class="deviate-btn" :class="{ open: isOpen }" @click="toggleOpen">
      <span>⚠️ Ada yang melenceng?</span>
      <span class="arrow">{{ isOpen ? '▲' : '▼' }}</span>
    </button>

    <div v-if="isOpen" class="deviate-body">
      <textarea
        v-model="text"
        rows="4"
        placeholder="Tulis apa yang terjadi. Bukan buat dihakimi—buat dipahami."
        class="deviate-textarea"
      />
      <div class="deviate-actions">
        <button class="btn-cancel" @click="isOpen = false">Batal</button>
        <button class="btn-save" @click="save">Simpan</button>
      </div>
    </div>

    <div v-if="!isOpen && savedDeviation" class="deviation-saved">
      <span class="dot" />
      <span class="saved-text">{{ savedDeviation }}</span>
    </div>
  </section>
</template>

<style scoped>
.section-card {
  background: #1e293b;
  border-radius: 14px;
  padding: 16px 18px;
  margin-bottom: 12px;
}

.deviate-btn {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: none;
  border: none;
  color: #f59e0b;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
  text-align: left;
}

.arrow {
  color: #64748b;
  font-size: 11px;
}

.deviate-body {
  margin-top: 12px;
}

.deviate-textarea {
  width: 100%;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
  color: #e2e8f0;
  font-size: 14px;
  padding: 12px;
  resize: none;
  font-family: inherit;
  box-sizing: border-box;
  line-height: 1.5;
}

.deviate-textarea::placeholder {
  color: #475569;
}

.deviate-actions {
  display: flex;
  gap: 8px;
  margin-top: 10px;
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

.btn-save {
  padding: 8px 20px;
  background: #22c55e;
  border: none;
  border-radius: 8px;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.deviation-saved {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: 10px;
}

.dot {
  flex-shrink: 0;
  width: 6px;
  height: 6px;
  background: #f59e0b;
  border-radius: 50%;
  margin-top: 5px;
}

.saved-text {
  font-size: 13px;
  color: #94a3b8;
  line-height: 1.5;
}
</style>
