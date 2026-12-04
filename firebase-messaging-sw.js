// Telecast service worker: shows a quiet pop-up notification when a student calls a teacher.
// The phone's own notification settings decide the sound and style.
self.addEventListener('push', event => {
  let p = {};
  try { p = event.data ? event.data.json() : {}; } catch { p = {}; }
  const d = p.data || {}, n = p.notification || {};
  const title = d.title || n.title || 'Telecast';
  const body = d.body || n.body || 'A student is looking for you.';
  event.waitUntil(self.registration.showNotification(title, { body, tag: d.tag || 'telecast', icon: '/icon.svg', data: { url: '/teacher' } }));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if (c.url.includes('/teacher') && 'focus' in c) return c.focus();
    return clients.openWindow('/teacher');
  }));
});
