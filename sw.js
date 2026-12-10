const CACHE_NAME = 'stok-muk-lsp-v1';
const STATIC_ASSETS = [
    './',
    './index.html',
    './style.css',
    './script.js',
    './manifest.json',
    './copy-machine.png'
];

// Install: simpan aset inti ke cache
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(STATIC_ASSETS);
        })
    );
    self.skipWaiting();
});

// Activate: bersihkan cache versi lama
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys
                    .filter((key) => key !== CACHE_NAME)
                    .map((key) => caches.delete(key))
            );
        })
    );
    self.clients.claim();
});

// Fetch: network-first untuk halaman & aset lokal, lewati request ke Google Apps Script / WhatsApp
self.addEventListener('fetch', (event) => {
    const req = event.request;

    // Jangan cache request POST atau request eksternal ke Google Apps Script (code.gs) & WhatsApp
    if (
        req.method !== 'GET' ||
        req.url.includes('script.google.com') ||
        req.url.includes('script.googleusercontent.com') ||
        req.url.includes('wa.me')
    ) {
        return;
    }

    const url = new URL(req.url);

    // Untuk file lokal di origin yang sama: Network First, fallback ke Cache saat offline
    if (url.origin === self.location.origin) {
        event.respondWith(
            fetch(req)
                .then((networkRes) => {
                    if (networkRes && networkRes.status === 200) {
                        const resClone = networkRes.clone();
                        caches.open(CACHE_NAME).then((cache) => cache.put(req, resClone));
                    }
                    return networkRes;
                })
                .catch(() => caches.match(req))
        );
    }
});