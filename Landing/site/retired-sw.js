// Served at /sw.js. Sacred Timeline used to run at the root with a service worker at /sw.js; it now
// lives at /miniflix/sacred-timeline/ with its own worker. Browsers that still have the old root
// worker fetch this file on their next update check, and it removes itself and its old cache.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => {
  e.waitUntil(caches.delete('st-v1').then(() => self.registration.unregister()))
})
