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
