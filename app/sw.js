/* 강사모집 지원기 PWA 서비스워커
   - 설치 시 앱 화면과 아이콘을 버전별 캐시에 저장
   - 페이지 이동: network-first, 오프라인일 때 캐시된 앱 화면으로 대체
   - 이미지·매니페스트 등 정적 자산: stale-while-revalidate
   - 버전을 올리면 이전 'instructor-hub-' 캐시는 자동 삭제 */
var VERSION = 'instructor-hub-v16-2027-01-01';
var SCOPE_URL = new URL('./', self.location.href);
var SHELL_URL = new URL('./index.html', self.location.href).href;
var PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './invite.js?v=1',
  './channel.js?v=2',
  './gate.js?v=3',
  './credits.js?v=3',
  './dreamlab-logo.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(VERSION).then(function (cache) {
      return cache.addAll(PRECACHE);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== VERSION && key.indexOf('instructor-hub-') === 0) {
          return caches.delete(key);
        }
        return Promise.resolve();
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // 앱 범위(/app/) 밖의 요청은 건드리지 않음
  if (url.pathname.indexOf(SCOPE_URL.pathname) !== 0) return;

  // 매일 바뀌는 실제 공고 데이터는 항상 네트워크 먼저 (오프라인이면 마지막 사본)
  if (url.pathname.indexOf('/app/data/') === 0) {
    event.respondWith(
      fetch(req).then(function (res) {
        if (res && res.status === 200) {
          var copy = res.clone();
          caches.open(VERSION).then(function (cache) { cache.put(url.pathname, copy); });
        }
        return res;
      }).catch(function () { return caches.match(url.pathname); })
    );
    return;
  }

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(VERSION).then(function (cache) { cache.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) {
          return hit || caches.match(SHELL_URL);
        });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(function (cached) {
      var network = fetch(req).then(function (res) {
        if (res && res.status === 200 && res.type === 'basic') {
          var copy = res.clone();
          caches.open(VERSION).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () {
        return cached;
      });
      return cached || network;
    })
  );
});
