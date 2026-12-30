// V& phone app helper. Install support + push notifications. Stores only a random phone id (no personal data).
var EXEC = 'https://script.google.com/macros/s/AKfycbx4-rV8kNK7OqShpReziY0nnyBH9ZyfQZuX_Rf9_r1FZ3xIdo6GV24gScJu9jpJck7jQg/exec';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
function pid() { return caches.open('vand').then(function (c) { return c.match('pid'); }).then(function (r) { return r ? r.text() : ''; }).catch(function () { return ''; }); }
self.addEventListener('push', function (e) {
  e.waitUntil(pid().then(function (id) {
    if (!id) return { n: 0, body: 'You have an update in V&' };
    return fetch(EXEC + '?pb=' + encodeURIComponent(id)).then(function (r) { return r.json(); }).catch(function () { return { n: 0, body: 'You have an update in V&' }; });
  }).then(function (j) {
    var n = Math.max(0, parseInt(j && j.n, 10) || 0);
    if (self.navigator && self.navigator.setAppBadge) { try { n ? self.navigator.setAppBadge(n) : self.navigator.clearAppBadge(); } catch (x) {} }
    return self.registration.showNotification('V&', { body: String(j && j.body || 'You have an update in V&'), icon: 'icon-192.png?v=12', badge: 'favicon-circle.png?v=12', tag: 'vand', renotify: true });
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) {
    for (var i = 0; i < cs.length; i++) if ('focus' in cs[i]) return cs[i].focus();
    return self.clients.openWindow('./');
  }));
});
