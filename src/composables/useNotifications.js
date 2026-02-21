import { ref } from 'vue'

const SCHEDULE = [
  { hour: 17, minute: 30, body: 'Buka jangan kalap.' },
  { hour: 21, minute: 0, body: 'Sudah minum air 2 liter?' },
  { hour: 22, minute: 30, body: 'Stop scrolling. Tidur.' },
]

export function useNotifications() {
  const permission = ref(Notification.permission)

  async function requestPermission() {
    const result = await Notification.requestPermission()
    permission.value = result
    if (result === 'granted') {
      scheduleLocalNotifications()
      localStorage.setItem('notif_dismissed', 'granted')
    } else {
      localStorage.setItem('notif_dismissed', 'denied')
    }
  }

  function scheduleLocalNotifications() {
    if (Notification.permission !== 'granted') return

    const now = new Date()
    for (const item of SCHEDULE) {
      const target = new Date()
      target.setHours(item.hour, item.minute, 0, 0)
      const msUntil = target - now
      if (msUntil > 0) {
        setTimeout(() => {
          new Notification('Ramadan Cutting', {
            body: item.body,
            icon: '/icons/icon-192x192.png',
          })
        }, msUntil)
      }
    }
  }

  const isDismissed = localStorage.getItem('notif_dismissed') !== null
  const shouldShowPrompt = !isDismissed && Notification.permission === 'default'

  return { permission, shouldShowPrompt, requestPermission, scheduleLocalNotifications }
}
