self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch(err) {}
  const title = d.title || 'المتابعة اليومية';
  e.waitUntil(self.registration.showNotification(title, {
    body: d.body || '', icon: 'https://www.itqanbs.sa/assets/logo-mark.png',
    badge: 'https://www.itqanbs.sa/assets/logo-mark.png', data: { url: d.url || '/' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = e.notification.data?.url || '/';
  e.waitUntil(clients.matchAll({ type: 'window' }).then(list => {
    for (const c of list) if (c.url.includes('/daily/') && 'focus' in c) return c.focus();
    if (clients.openWindow) return clients.openWindow(url);
  }));
});
