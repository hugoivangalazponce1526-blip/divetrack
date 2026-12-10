// Parte del "service worker" de DiveTrack que se ocupa de las notificaciones.

// Aviso que manda la nube: llega aunque la app esté cerrada o el celular bloqueado.
// Trae { title, body, tag, level, at }; el teléfono lo muestra con su sonido de notificaciones.
self.addEventListener('push', (event) => {
  let d = {}
  try { d = event.data ? event.data.json() : {} } catch { /* aviso sin datos legibles: se muestra uno genérico */ }
  const danger = d.level === 'danger'
  event.waitUntil(
    self.registration.showNotification(typeof d.title === 'string' && d.title ? d.title : 'DiveTrack', {
      body: typeof d.body === 'string' && d.body ? d.body : 'Hay un aviso nuevo en la faena.',
      // el mismo aviso mostrado por la app abierta y por la nube ocupa un solo lugar
      tag: typeof d.tag === 'string' && d.tag ? d.tag : 'divetrack',
      renotify: true,
      requireInteraction: danger,
      lang: 'es',
      icon: 'icon-192.png',
      badge: 'icon-192.png',
      vibrate: danger ? [500, 120, 500, 120, 500, 120, 500] : [300, 150, 300, 150, 300],
      timestamp: typeof d.at === 'number' ? d.at : Date.now(),
    }),
  )
})

// Al tocar una notificación de DiveTrack se vuelve a la app (o se abre si estaba cerrada).
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const c of list) if ('focus' in c) return c.focus()
      return self.clients.openWindow(self.registration.scope)
    }),
  )
})
