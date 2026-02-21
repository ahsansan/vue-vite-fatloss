<script setup>
import { useNotifications } from '../composables/useNotifications.js'

const { shouldShowPrompt, requestPermission } = useNotifications()

function dismiss() {
  localStorage.setItem('notif_dismissed', 'dismissed')
  location.reload()
}
</script>

<template>
  <div v-if="shouldShowPrompt" class="notif-banner">
    <div class="notif-text">
      <span class="notif-icon">🔔</span>
      <div>
        <strong>Aktifkan notifikasi</strong>
        <p>Biar kamu diingetin buka, minum air, & tidur.</p>
      </div>
    </div>
    <div class="notif-actions">
      <button class="btn-dismiss" @click="dismiss">Nanti</button>
      <button class="btn-allow" @click="requestPermission">Aktifkan</button>
    </div>
  </div>
</template>

<style scoped>
.notif-banner {
  background: #1e3a5f;
  border: 1px solid #1d4ed8;
  border-radius: 14px;
  padding: 14px 16px;
  margin-bottom: 12px;
}

.notif-text {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  margin-bottom: 12px;
}

.notif-icon {
  font-size: 20px;
  flex-shrink: 0;
}

.notif-text strong {
  display: block;
  font-size: 14px;
  color: #e2e8f0;
  margin-bottom: 2px;
}

.notif-text p {
  font-size: 12px;
  color: #94a3b8;
  margin: 0;
}

.notif-actions {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}

.btn-dismiss {
  padding: 7px 14px;
  background: transparent;
  border: 1px solid #334155;
  border-radius: 8px;
  color: #64748b;
  font-size: 13px;
  cursor: pointer;
}

.btn-allow {
  padding: 7px 16px;
  background: #2563eb;
  border: none;
  border-radius: 8px;
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
</style>
