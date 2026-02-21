let _deviceId = null

export function initDeviceId() {
  let id = localStorage.getItem('device_id')
  if (!id) {
    id = crypto.randomUUID()
    localStorage.setItem('device_id', id)
  }
  _deviceId = id
}

export function useDeviceId() {
  return { deviceId: _deviceId }
}
