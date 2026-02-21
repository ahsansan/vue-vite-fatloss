<script setup>
import { computed } from 'vue'

const props = defineProps({
  day: { type: Number, default: 1 },
  totalDays: { type: Number, default: 30 },
})

const percent = computed(() => Math.min((props.day / props.totalDays) * 100, 100))
</script>

<template>
  <div class="progress-wrap">
    <div class="progress-label">
      <span class="day-text">Hari <strong>{{ day }}</strong></span>
      <span class="total-text">/ {{ totalDays }}</span>
    </div>
    <div class="progress-track">
      <div class="progress-fill" :style="{ width: percent + '%' }" />
    </div>
    <p class="progress-sub">{{ Math.round(percent) }}% selesai · {{ totalDays - day }} hari lagi</p>
  </div>
</template>

<style scoped>
.progress-wrap {
  background: #1e293b;
  border-radius: 14px;
  padding: 16px 18px;
  margin-bottom: 12px;
}

.progress-label {
  display: flex;
  align-items: baseline;
  gap: 4px;
  margin-bottom: 10px;
}

.day-text {
  font-size: 22px;
  color: #e2e8f0;
}

.day-text strong {
  font-size: 32px;
  font-weight: 700;
  color: #38bdf8;
}

.total-text {
  font-size: 16px;
  color: #64748b;
}

.progress-track {
  height: 8px;
  background: #0f172a;
  border-radius: 99px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #0ea5e9, #38bdf8);
  border-radius: 99px;
  transition: width 0.5s ease;
}

.progress-sub {
  font-size: 12px;
  color: #475569;
  margin: 8px 0 0;
}
</style>
