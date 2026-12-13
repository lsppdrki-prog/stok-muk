# Katalog Permohonan Stok MUK LSP (PWA)

Aplikasi web katalog dan form permohonan stok Materi Uji Kompetensi (MUK) LSP Ratu Kompetensi Indonesia dengan dukungan **Progressive Web App (PWA)** dan integrasi WhatsApp + Google Apps Script.

## Struktur Folder

```text
├── index.html             # Struktur utama HTML
├── manifest.json          # Konfigurasi PWA (ikon, nama, tema)
├── sw.js                  # Service Worker untuk dukungan offline & instalasi PWA
├── .nojekyll              # Memastikan GitHub Pages menyajikan semua file statis tanpa Jekyll
├── css/
│   └── style.css          # Stylesheet kustom tambahan
├── js/
│   ├── tailwind-config.js # Konfigurasi tema warna & font Tailwind CSS
│   └── app.js             # Logika katalog, keranjang, WhatsApp, Google Sheets, & registrasi PWA
├── icons/
│   ├── icon-192x192.png   # Ikon PWA 192x192
│   └── icon-512x512.png   # Ikon PWA 512x512
└── image/                 # Folder untuk foto sampul MUK (.jpeg)
```

## Cara Upload ke GitHub & Aktifkan GitHub Pages

1. Ekstrak seluruh isi file ZIP ini.
2. Masukkan file gambar sampul MUK (`.jpeg`) Anda ke dalam folder `image/`.
3. Buat repositori baru di GitHub, lalu unggah seluruh file dan folder di dalam hasil ekstrak ke cabang `main`.
4. Buka **Settings > Pages** pada repositori GitHub Anda.
5. Pada bagian **Build and deployment**, pilih **Source: Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Setelah aktif, aplikasi siap diakses dan diinstal sebagai PWA di Android, iOS, maupun Desktop.
