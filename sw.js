/* 圣诞树小应用 · Service Worker
   页面走「网络优先」，其余同源静态资源走「缓存优先」，
   这样装到桌面后断网也能打开，改版后刷新就能拿到新页面。 */

const VERSION = 'ct-v17.6-2';
const CORE = [
  './',
  './index.html',
  './manifest.json',
  './assets/three.js',
  './assets/fonts/cinzel-decorative-700.woff2',
  './icon-192.png',
  './icon-512.png',
  './maskable-512.png'
];

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(
    caches.open(VERSION).then(function (cache) {
      return Promise.all(CORE.map(function (url) {
        return cache.add(new Request(url, { cache: 'reload' })).catch(function () {});
      }));
    })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== VERSION) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  /* 音频拖动进度会带 Range，交给网络，不走缓存 */
  if (req.headers.has('range')) return;

  /* 页面：网络优先，失败回落缓存（断网也能开） */
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(function (res) {
        const copy = res.clone();
        caches.open(VERSION).then(function (c) { c.put('./index.html', copy); });
        return res;
      }).catch(function () {
        return caches.match('./index.html').then(function (r) { return r || caches.match('./'); });
      })
    );
    return;
  }

  /* 静态资源：缓存优先，命中即返回；没有就取回来顺手存一份 */
  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && (res.status === 200 || res.status === 206) && res.type === 'basic') {
          const copy = res.clone();
          caches.open(VERSION).then(function (c) { c.put(req, copy); });
        }
        return res;
      });
    })
  );
});