// Jawla accounts: يحفظ ملفات التطبيق ليفتح دون إنترنت.
// البيانات لا تمر من هنا: تُحفظ في الجهاز وتُزامن مع Supabase مباشرة دون تخزين مؤقت.
const CACHE = 'jawla-acc-2026.12.05-3';
const CORE = ['./','./index.html','./manifest.webmanifest','./icon.png','./apple-touch-icon.png','./vendor/supabase.js',
 './fonts/plex-ar-400.woff2','./fonts/plex-la-400.woff2','./fonts/plex-ar-600.woff2','./fonts/plex-la-600.woff2','./fonts/plex-ar-700.woff2','./fonts/plex-la-700.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('jawla-acc-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url); if (url.origin !== location.origin) return;
  if (url.pathname.endsWith('/version.json')) return;
  if (req.mode === 'navigate' || url.pathname.endsWith('/index.html')) {
    e.respondWith(fetch(req).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put('./index.html', c)); } return res; }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(req, c)); } return res; })));
});
