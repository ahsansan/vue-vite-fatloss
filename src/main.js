import { createApp } from 'vue'
import './assets/main.css'
import { initDeviceId } from './composables/useDeviceId.js'

// Must run before supabase.js is imported anywhere
initDeviceId()

// Dynamically import App (which triggers supabase.js import after deviceId is ready)
import('./App.vue').then(({ default: App }) => {
  createApp(App).mount('#app')
})
