import { precacheAndRoute } from 'workbox-precaching'

// Injected by vite-plugin-pwa at build time
precacheAndRoute(self.__WB_MANIFEST)

// ── Scheduled push notifications ─────────────────────────────────────────────
const SCHEDULE = [
  { hour: 17, minute: 30, body: 'Buka jangan kalap.' },
  { hour: 21, minute: 0, body: 'Sudah minum air 2 liter?' },
  { hour: 22, minute: 30, body: 'Stop scrolling. Tidur.' },
]

const firedToday = new Set()

function checkSchedule() {
  const now = new Date()
  const dayKey = now.toISOString().slice(0, 10)

  // Reset on new day
  if (!firedToday.has('__day__' + dayKey)) {
    firedToday.clear()
    firedToday.add('__day__' + dayKey)
  }

  for (const item of SCHEDULE) {
    const key = `${dayKey}-${item.hour}-${item.minute}`
    if (firedToday.has(key)) continue

    if (now.getHours() === item.hour && now.getMinutes() === item.minute) {
      firedToday.add(key)
      self.registration.showNotification('Ramadan Cutting', {
        body: item.body,
        icon: '/icons/icon-192x192.png',
        badge: '/icons/icon-192x192.png',
        tag: key,
        renotify: false,
      })
    }
  }
}

self.addEventListener('install', () => {
  self.skipWaiting()
  setInterval(checkSchedule, 60_000)
})

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim())
  setInterval(checkSchedule, 60_000)
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  event.waitUntil(
    self.clients
      .matchAll({ type: 'window', includeUncontrolled: true })
      .then((clients) => {
        if (clients.length > 0) return clients[0].focus()
        return self.clients.openWindow('/')
      })
  )
})
