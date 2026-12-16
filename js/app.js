// Nomor WhatsApp resmi Admin / Logistik MUK LSP yang dikunci permanen
const LOCKED_ADMIN_WA = '6281388326646';
// Web App URL Google Apps Script yang dikunci permanen (tidak mengubah code.gs)
const LOCKED_GOOGLE_SHEET_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbwzeNohXJxV1_681mSzBNJWcWWsbQmmqPF6_M7xG63GgPL2NbNs2dMzCUThizQEKMh3/exec';

// Batas Jam Operasional Pemesanan (WIB / Asia/Jakarta): 06.00 s/d 14.30 WIB
const ORDER_OPEN_MINUTES = 6 * 60;       // 06:00 WIB (360 menit)
const ORDER_CLOSE_MINUTES = 14 * 60 + 30; // 14:30 WIB (870 menit)

const HARI_INDO = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

function getCurrentWibTime() {
    const now = new Date();
    const utcMs = now.getTime() + (now.getTimezoneOffset() * 60000);
    const wibDate = new Date(utcMs + (7 * 3600000));
    const hour = wibDate.getHours();
    const minute = wibDate.getMinutes();
    const second = wibDate.getSeconds();
    const dayIndex = wibDate.getDay();

    return {
        wibDate,
        dayIndex,
        hour,
        minute,
        second,
        totalMinutes: hour * 60 + minute,
        totalSeconds: hour * 3600 + minute * 60 + second,
        timeText: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')} WIB`
    };
}

function isWithinOrderHours() {
    const wib = getCurrentWibTime();
    const isOpen = wib.totalMinutes >= ORDER_OPEN_MINUTES && wib.totalMinutes <= ORDER_CLOSE_MINUTES;
    return { ...wib, isOpen };
}

function getCountdownToNextOpen(wib) {
    const openSeconds = ORDER_OPEN_MINUTES * 60;
    let diffSeconds = 0;
    let nextDayIndex = wib.dayIndex;

    if (wib.totalSeconds < openSeconds) {
        diffSeconds = openSeconds - wib.totalSeconds;
    } else {
        diffSeconds = (24 * 3600 - wib.totalSeconds) + openSeconds;
        nextDayIndex = (wib.dayIndex + 1) % 7;
    }

    const hours = Math.floor(diffSeconds / 3600);
    const minutes = Math.floor((diffSeconds % 3600) / 60);
    const seconds = diffSeconds % 60;

    return {
        hours: String(hours).padStart(2, '0'),
        minutes: String(minutes).padStart(2, '0'),
        seconds: String(seconds).padStart(2, '0'),
        nextDayName: HARI_INDO[nextDayIndex]
    };
}

function updateOrderWindowUI() {
    const status = isWithinOrderHours();
    const closedScreen = document.getElementById('order-closed-screen');
    const openContent = document.getElementById('order-open-content');
    const mobileStickyBar = document.getElementById('mobile-sticky-bar');
    const clockEl = document.getElementById('wib-clock-display');
    const closedClockEl = document.getElementById('closed-wib-clock');

    if (clockEl) clockEl.textContent = status.timeText;
    if (closedClockEl) closedClockEl.textContent = status.timeText;

    if (status.isOpen) {
        closedScreen?.classList.add('hidden');
        openContent?.classList.remove('hidden');
        mobileStickyBar?.classList.remove('hidden');
    } else {
        closedScreen?.classList.remove('hidden');
        openContent?.classList.add('hidden');
        mobileStickyBar?.classList.add('hidden');
        startPixelNightOfficeAnimation();

        const cd = getCountdownToNextOpen(status);
        const hEl = document.getElementById('cd-hours');
        const mEl = document.getElementById('cd-minutes');
        const sEl = document.getElementById('cd-seconds');
        const nextEl = document.getElementById('cd-next-open-text');

        if (hEl) hEl.textContent = cd.hours;
        if (mEl) mEl.textContent = cd.minutes;
        if (sEl) sEl.textContent = cd.seconds;
        if (nextEl) nextEl.textContent = `Buka lagi ${cd.nextDayName} pukul 06:00 WIB`;
    }

    updateSummaryTotals();
}


// Daftar Rincian Isi Perangkat Berdasarkan Kategori
const DETAIL_CONTENT_MUK = [
    '1. FR.APL.01. Permohonan Sertifikasi Kompetensi',
    '2. FR.APL.02. Asesmen Mandiri',
    '3. FR AK 07. Ceklis Penyesuaian yang Wajar',
    '4. FR.AK.04. Formulir Banding',
    '5. FR.AK.01. Persetujuan Asesmen dan Kerahasiaan',
    '6. FR.IA.01.CL - Ceklis Observasi Aktivitas di Tempat Kerja atau Tempat Kerja Simulasi',
    '7. FR.IA.02. TPD - Tugas Praktik Demonstrasi',
    '8. FR.IA.03. PMO - Pertanyaan Untuk Mendukung Observasi',
    '9. FR.IA.06. A. DPT - Pertanyaan Tertulis Esai',
    '10. Lembar Jawab Pertanyaan Esai',
    '11. FR.AK.02. Rekaman Asesmen Kompetensi',
    '12. FR.AK.03. Umpan Balik dan Catatan Asesmen'
];

const DETAIL_CONTENT_SPRINT = [
    '1. DAFTAR HADIR ASESOR KOMPETENSI',
    '2. DAFTAR HADIR ASESI',
    '3. FR.AK.05. LAPORAN ASESMEN',
    '4. FR.AK.06. MENINJAU PROSES ASESMEN',
    '5. BERITA ACARA ASESMEN KOMPETENSI'
];

const DETAIL_CONTENT_TANDA_TERIMA = [
    '1. BERITA ACARA SERAH TERIMA SERIFIKAT KOMPETENSI',
    '2. DAFTAR NAMA TANDA TERIMA SERTIFIKAT',
    '3. SURAT PERNYATAAN PEMEGANG SERTIFIKAT KOMPETENSI (12) lembar'
];

const DETAIL_CONTENT_VERIFIKASI_TUK = [
    '1. DAFTAR HADIR VERIFIKASI TEMPAT UJI KOMPETENSI (TUK)',
    '2. CEKLIS PERSYARATAN & KELAYAKAN SARANA PRASARANA TUK',
    '3. BERITA ACARA VERIFIKASI TEMPAT UJI KOMPETENSI'
];

// Katalog Produk MUK Bergambar (Tersimpan di folder image/)
const DEFAULT_MUK_LIST = [
    {
        id: 'housekeeper',
        name: 'MUK Housekeeper',
        sector: 'DOMESTIK',
        badge: 'Pekerja Domestik',
        detailCategory: 'Kategori MUK • Pekerja Domestik',
        image: 'image/housekeeper.jpeg',
        fallbackColor: '#059669',
        shortDesc: 'Buku Dokumen Materi Uji Kompetensi Skema Okupasi Housekeeper (12 Formulir FR lengkap).',
        detailList: DETAIL_CONTENT_MUK,
        qty: 0
    },
    {
        id: 'caretaker',
        name: 'MUK Caretaker',
        sector: 'DOMESTIK',
        badge: 'Pekerja Domestik',
        detailCategory: 'Kategori MUK • Pekerja Domestik',
        image: 'image/Caretaker.jpeg',
        fallbackColor: '#059669',
        shortDesc: 'Buku Dokumen Materi Uji Kompetensi Skema Caretaker (12 Formulir FR lengkap).',
        detailList: DETAIL_CONTENT_MUK,
        qty: 0
    },
    {
        id: 'babysitter',
        name: 'MUK Babysitter',
        sector: 'DOMESTIK',
        badge: 'Pekerja Domestik',
        detailCategory: 'Kategori MUK • Pekerja Domestik',
        image: 'image/Babysitter.jpeg',
        fallbackColor: '#059669',
        shortDesc: 'Buku Dokumen Materi Uji Kompetensi Skema Babysitter (12 Formulir FR lengkap).',
        detailList: DETAIL_CONTENT_MUK,
        qty: 0
    },
    {
        id: 'sprint-housekeeper',
        name: 'Sprint Housekeeper',
        sector: 'DOMESTIK',
        badge: 'Kategori Sprint',
        detailCategory: 'Kategori Sprint • Administrasi Uji',
        image: 'image/SPRINT.jpeg',
        fallbackColor: '#047857',
        shortDesc: 'Paket dokumen administrasi pelaksanaan uji kompetensi skema Housekeeper (5 berkas utama).',
        detailList: DETAIL_CONTENT_SPRINT,
        qty: 0
    },
    {
        id: 'sprint-caretaker',
        name: 'Sprint Caretaker',
        sector: 'DOMESTIK',
        badge: 'Kategori Sprint',
        detailCategory: 'Kategori Sprint • Administrasi Uji',
        image: 'image/SPRINT.jpeg',
        fallbackColor: '#047857',
        shortDesc: 'Paket dokumen administrasi pelaksanaan uji kompetensi skema Caretaker (5 berkas utama).',
        detailList: DETAIL_CONTENT_SPRINT,
        qty: 0
    },
    {
        id: 'sprint-baby',
        name: 'Sprint Baby',
        sector: 'DOMESTIK',
        badge: 'Kategori Sprint',
        detailCategory: 'Kategori Sprint • Administrasi Uji',
        image: 'image/SPRINT.jpeg',
        fallbackColor: '#047857',
        shortDesc: 'Paket dokumen administrasi pelaksanaan uji kompetensi skema Babysitter (5 berkas utama).',
        detailList: DETAIL_CONTENT_SPRINT,
        qty: 0
    },
    {
        id: 'sawit-penanaman',
        name: 'MUK Pelaksana Penanaman',
        sector: 'SAWIT',
        badge: 'Kelapa Sawit',
        detailCategory: 'Kategori MUK • Sektor Kelapa Sawit',
        image: 'image/Penanaman.jpeg',
        fallbackColor: '#059669',
        shortDesc: 'Buku Dokumen Materi Uji Kompetensi Skema Pelaksana Penanaman Kelapa Sawit (12 Formulir FR).',
        detailList: DETAIL_CONTENT_MUK,
        qty: 0
    },
    {
        id: 'sawit-panen',
        name: 'MUK Pelaksanaan Panen',
        sector: 'SAWIT',
        badge: 'Kelapa Sawit',
        detailCategory: 'Kategori MUK • Sektor Kelapa Sawit',
        image: 'image/Pemanenan.jpeg',
        fallbackColor: '#059669',
        shortDesc: 'Buku Dokumen Materi Uji Kompetensi Skema Pelaksana Panen Kelapa Sawit (12 Formulir FR).',
        detailList: DETAIL_CONTENT_MUK,
        qty: 0
    },
    {
        id: 'sawit-pemeliharaan',
        name: 'MUK Pemeliharaan Kelapa Sawit',
        sector: 'SAWIT',
        badge: 'Kelapa Sawit',
        detailCategory: 'Kategori MUK • Sektor Kelapa Sawit',
        image: 'image/Pemeliharaan.jpeg',
        fallbackColor: '#059669',
        shortDesc: 'Buku Dokumen Materi Uji Kompetensi Skema Pemelihara Tanaman Kelapa Sawit (12 Formulir FR).',
        detailList: DETAIL_CONTENT_MUK,
        qty: 0
    },
    {
        id: 'sawit-kerani',
        name: 'MUK Kerani Perkebunan Kelapa Sawit',
        sector: 'SAWIT',
        badge: 'Kelapa Sawit',
        detailCategory: 'Kategori MUK • Sektor Kelapa Sawit',
        image: 'image/kirani.jpeg',
        fallbackColor: '#059669',
        shortDesc: 'Buku Dokumen Materi Uji Kompetensi Skema Kerani Perkebunan Kelapa Sawit (12 Formulir FR).',
        detailList: DETAIL_CONTENT_MUK,
        qty: 0
    },
    {
        id: 'verifikasi-tuk',
        name: 'Verifikasi TUK',
        sector: 'UMUM',
        badge: 'Formulir TUK',
        detailCategory: 'Kategori Verifikasi TUK',
        image: 'image/verifikasi.jpeg',
        fallbackColor: '#065F46',
        shortDesc: 'Daftar Hadir & Formulir Verifikasi Tempat Uji Kompetensi (TUK) sebelum pelaksanaan uji.',
        detailList: DETAIL_CONTENT_VERIFIKASI_TUK,
        qty: 0
    },
    {
        id: 'tanda-terima-sertifikat',
        name: 'Form Tanda Terima Sertifikat',
        sector: 'UMUM',
        badge: 'Formulir Sertifikat',
        detailCategory: 'Kategori Form Tanda Terima Sertifikat',
        image: 'image/Tanda Terima.jpeg',
        fallbackColor: '#065F46',
        shortDesc: 'Paket Berita Acara Serah Terima, Daftar Nama Penerima, dan Surat Pernyataan Pemegang Sertifikat.',
        detailList: DETAIL_CONTENT_TANDA_TERIMA,
        qty: 0
    }
];

const BULAN_INDO = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

const ADVISOR_PROFILE_KEY = 'lsp_muk_advisor_profile_v1';

let mukItems = DEFAULT_MUK_LIST.map(item => ({ ...item }));
let customMukItems = [{ id: 'custom-1', sector: 'Sektor Lain', name: '', qty: 0 }];
let activeSectorFilter = 'ALL';
let currentSearchQuery = '';
let activeDetailProductId = null;

function initApp() {
    const yearEl = document.getElementById('year-now');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const now = new Date();
    const timeEl = document.getElementById('preview-time');
    if (timeEl) {
        timeEl.textContent = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    }

    loadSavedAdvisorProfile();
    renderMukRows();
    renderCustomMukRows();
    updatePreview();
    updateOrderWindowUI();
    setInterval(updateOrderWindowUI, 1000);
    registerServiceWorker();
}

// initApp() dipanggil di akhir file setelah semua variabel terinisialisasi

function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js')
                .then((registration) => {
                    console.log('PWA Service Worker terdaftar:', registration.scope);
                })
                .catch((error) => {
                    console.warn('Pendaftaran Service Worker gagal:', error);
                });
        });
    }
}

function syncSearchInputs(val) {
    currentSearchQuery = val || '';
    const desk = document.getElementById('muk-search-input-desktop');
    const mob = document.getElementById('muk-search-input-mobile');
    if (desk && desk.value !== currentSearchQuery) desk.value = currentSearchQuery;
    if (mob && mob.value !== currentSearchQuery) mob.value = currentSearchQuery;
    renderMukRows();
}

function loadSavedAdvisorProfile() {
    try {
        const raw = localStorage.getItem(ADVISOR_PROFILE_KEY);
        if (!raw) return;
        const prof = JSON.parse(raw);
        if (prof.nama) document.getElementById('nama-pemohon').value = prof.nama;
        if (prof.hp) document.getElementById('hp-pemohon').value = prof.hp;
        if (prof.alamat) document.getElementById('alamat-pengiriman').value = prof.alamat;
        if (prof.nama || prof.hp) {
            document.getElementById('saved-profile-badge')?.classList.remove('hidden');
        }
    } catch (e) {}
}

function handleProfileInput() {
    try {
        const prof = {
            nama: (document.getElementById('nama-pemohon')?.value || '').trim(),
            hp: (document.getElementById('hp-pemohon')?.value || '').trim(),
            alamat: (document.getElementById('alamat-pengiriman')?.value || '').trim()
        };
        localStorage.setItem(ADVISOR_PROFILE_KEY, JSON.stringify(prof));
        const badge = document.getElementById('saved-profile-badge');
        if (badge) {
            if (prof.nama) badge.classList.remove('hidden');
            else badge.classList.add('hidden');
        }
    } catch (e) {}
    updatePreview();
}

function applyQuickBundle(schemeKey) {
    const sprintMap = {
        housekeeper: 'sprint-housekeeper',
        caretaker: 'sprint-caretaker',
        babysitter: 'sprint-baby'
    };
    const targetIds = [schemeKey, sprintMap[schemeKey], 'verifikasi-tuk', 'tanda-terima-sertifikat'];
    targetIds.forEach(id => {
        const item = mukItems.find(m => m.id === id);
        if (item) item.qty = (parseInt(item.qty, 10) || 0) + 5;
    });
    setSectorFilter('ALL');
    renderMukRows();
    updatePreview();
    showToast(`Bundling ${schemeKey.toUpperCase()} (+5 set lengkap) masuk keranjang!`, 'success');
}

function setSectorFilter(filter) {
    activeSectorFilter = filter;
    const tabConfig = {
        ALL: { icon: 'fa-solid fa-border-all', label: 'Semua (12)' },
        DOMESTIK: { icon: 'fa-solid fa-house-user', label: 'Domestik' },
        SAWIT: { icon: 'fa-solid fa-seedling', label: 'Kelapa Sawit' },
        UMUM: { icon: 'fa-solid fa-file-lines', label: 'Formulir' },
        CUSTOM: { icon: 'fa-solid fa-plus', label: 'Sektor Lain' }
    };

    Object.entries(tabConfig).forEach(([key, cfg]) => {
        const btn = document.getElementById(`sector-tab-${key}`);
        if (!btn) return;
        if (key === filter) {
            btn.className = 'min-h-[38px] px-3 py-2 rounded-xl text-[11px] font-bold bg-[#ECFDF5] text-[#065F46] border border-slate-800 border-b-2 border-b-emerald-600 whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0';
            btn.innerHTML = `<i class="${cfg.icon} text-emerald-600"></i><span>${cfg.label}</span>`;
        } else {
            btn.className = 'min-h-[38px] px-3 py-2 rounded-xl text-[11px] font-semibold bg-white text-slate-700 border border-slate-300 hover:border-slate-800 whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0';
            btn.innerHTML = `<i class="${cfg.icon} text-emerald-600"></i><span>${cfg.label}</span>`;
        }
    });

    const mukContainer = document.getElementById('muk-items-container');
    if (filter === 'CUSTOM') {
        mukContainer.classList.add('hidden');
        document.getElementById('custom-muk-section')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
        mukContainer.classList.remove('hidden');
        renderMukRows();
    }
}

function buildProductFallbackSvg(item) {
    return `
        <div class="w-full h-full flex flex-col items-center justify-center p-3 text-center bg-slate-50">
            <div class="w-20 h-28 rounded-r-lg rounded-l-xs border border-slate-300 border-l-4 flex flex-col justify-between p-2 bg-white text-left" style="border-left-color: ${item.fallbackColor};">
                <span class="text-[7px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded text-white self-start" style="background:${item.fallbackColor};">BNSP</span>
                <div>
                    <div class="text-[9px] font-extrabold text-slate-900 leading-tight line-clamp-2">${escapeHtml(item.name)}</div>
                    <div class="text-[7px] text-slate-500 mt-0.5">Dokumen MUK</div>
                </div>
                <div class="h-1 w-8 rounded-full" style="background:${item.fallbackColor};"></div>
            </div>
        </div>
    `;
}

function renderMukRows() {
    const container = document.getElementById('muk-items-container');
    if (!container) return;
    container.innerHTML = '';
    const searchQuery = currentSearchQuery.trim().toLowerCase();

    const visibleItems = mukItems.filter(item => {
        if (activeSectorFilter === 'DOMESTIK' && item.sector !== 'DOMESTIK') return false;
        if (activeSectorFilter === 'SAWIT' && item.sector !== 'SAWIT') return false;
        if (activeSectorFilter === 'UMUM' && item.sector !== 'UMUM') return false;
        if (searchQuery) {
            const inName = item.name.toLowerCase().includes(searchQuery);
            const inBadge = item.badge.toLowerCase().includes(searchQuery);
            const inDetail = item.detailList.some(d => d.toLowerCase().includes(searchQuery));
            if (!inName && !inBadge && !inDetail) return false;
        }
        return true;
    });

    if (visibleItems.length === 0) {
        container.innerHTML = `
            <div class="col-span-full p-6 text-center bg-white rounded-2xl border border-slate-800 space-y-1.5">
                <i class="fa-solid fa-box-open text-2xl text-emerald-600"></i>
                <p class="text-xs font-bold text-slate-900">Perangkat MUK tidak ditemukan untuk "${escapeHtml(currentSearchQuery)}".</p>
                <p class="text-[11px] text-slate-500">Gunakan bagian <strong>Permohonan Custom MUK (Sektor Lain)</strong> di bawah untuk menambahkan skema baru.</p>
            </div>
        `;
        updateSummaryTotals();
        return;
    }

    visibleItems.forEach(item => {
        const isSelected = item.qty > 0;
        const card = document.createElement('article');
        card.id = `muk-card-${item.id}`;
        card.className = `group bg-white rounded-2xl border overflow-hidden flex flex-col justify-between transition-colors ${
            isSelected
                ? 'border-emerald-600 ring-2 ring-emerald-500/20'
                : 'border-slate-800 hover:border-emerald-600'
        }`;

        card.innerHTML = `
            <div>
                <!-- Baris Paling Atas Kartu: Label Kategori + Ikon Detail (Tidak Menimpa Sampul) -->
                <div class="px-2.5 pt-2.5 pb-1.5 flex items-center justify-between gap-1.5">
                    <span class="px-2 py-0.5 rounded-lg text-[9px] sm:text-[10px] font-bold bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0] truncate">
                        ${escapeHtml(item.badge)}
                    </span>
                    <button type="button" onclick="openProductDetailModal('${item.id}')" title="Lihat Detail Isi (${item.detailList.length} berkas)" aria-label="Detail ${escapeHtml(item.name)}"
                        class="w-7 h-7 rounded-lg bg-white hover:bg-[#ECFDF5] text-slate-700 hover:text-emerald-700 border border-slate-300 flex items-center justify-center shrink-0 transition-colors">
                        <i class="fa-solid fa-circle-info text-xs text-emerald-600"></i>
                    </button>
                </div>

                <!-- Kotak Pratinjau Sampul Buku (Border Internal Tipis) -->
                <div class="px-2.5">
                    <div class="relative aspect-[4/3] w-full rounded-xl bg-slate-50 overflow-hidden border border-slate-200">
                        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}"
                            class="w-full h-full object-cover"
                            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                        <div class="hidden w-full h-full items-center justify-center">
                            ${buildProductFallbackSvg(item)}
                        </div>

                        <!-- Info Jumlah Isi di Sudut Bawah Kotak Pratinjau (Tanpa Menutupi Judul) -->
                        <button type="button" onclick="openProductDetailModal('${item.id}')"
                            class="absolute bottom-1.5 right-1.5 px-2 py-0.5 rounded-md bg-white/95 hover:bg-[#ECFDF5] text-slate-800 border border-slate-300 text-[10px] font-bold flex items-center gap-1">
                            <i class="fa-solid fa-file-lines text-emerald-600 text-[9px]"></i>
                            <span>${item.detailList.length} isi</span>
                        </button>

                        ${isSelected ? `
                        <span class="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-emerald-600 text-white">
                            ${item.qty} eks
                        </span>` : ''}
                    </div>
                </div>

                <!-- Judul & Deskripsi Produk -->
                <div class="px-2.5 pt-2.5 pb-2">
                    <h3 class="font-extrabold text-slate-900 text-xs sm:text-sm leading-snug line-clamp-2" title="${escapeHtml(item.name)}">
                        ${escapeHtml(item.name)}
                    </h3>
                    <p class="text-[10px] sm:text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                        ${escapeHtml(item.shortDesc)}
                    </p>
                </div>
            </div>

            <!-- Footer Aksi Kartu: Detail + Tombol + Pesan Emerald / Kontrol - jumlah + -->
            <div class="px-2.5 pb-2.5 pt-1 flex items-center gap-1.5">
                <button type="button" onclick="openProductDetailModal('${item.id}')"
                    class="min-h-[38px] px-2.5 py-2 rounded-xl bg-white hover:bg-[#ECFDF5] active:scale-[0.98] text-slate-800 border border-slate-800 font-bold text-[11px] transition-all flex items-center justify-center gap-1 shrink-0">
                    <i class="fa-solid fa-list-ul text-emerald-600"></i>
                    <span>Detail</span>
                </button>

                ${isSelected ? `
                <div class="flex-1 min-h-[38px] flex items-center justify-between gap-0.5 bg-[#ECFDF5] border border-slate-800 rounded-xl px-1">
                    <button type="button" onclick="adjustMukQty('${item.id}', -1)" aria-label="Kurangi"
                        class="w-7 h-7 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 font-bold text-xs flex items-center justify-center shrink-0">
                        <i class="fa-solid fa-minus text-[10px]"></i>
                    </button>
                    <input type="number" id="qty-input-${item.id}" min="0" value="${item.qty}"
                        oninput="setMukQty('${item.id}', this.value)"
                        class="w-7 sm:w-9 h-7 text-center bg-transparent text-xs font-extrabold text-[#065F46] outline-none">
                    <button type="button" onclick="adjustMukQty('${item.id}', 1)" aria-label="Tambah"
                        class="w-7 h-7 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center shrink-0">
                        <i class="fa-solid fa-plus text-[10px]"></i>
                    </button>
                </div>
                ` : `
                <button type="button" onclick="adjustMukQty('${item.id}', 1)"
                    class="flex-1 min-h-[38px] py-2 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white border border-slate-800 font-bold text-[11px] transition-all flex items-center justify-center gap-1 min-w-0">
                    <i class="fa-solid fa-plus text-[10px] shrink-0"></i>
                    <span class="truncate">Pesan</span>
                </button>
                `}
            </div>
        `;
        container.appendChild(card);
    });

    updateSummaryTotals();
}

function adjustMukQty(id, delta) {
    const item = mukItems.find(m => m.id === id);
    if (!item) return;
    item.qty = Math.max(0, (parseInt(item.qty, 10) || 0) + delta);
    renderMukRows();
    updatePreview();
    if (activeDetailProductId === id) {
        const detailInput = document.getElementById('detail-modal-qty-input');
        if (detailInput) detailInput.value = item.qty;
    }
}

function setMukQty(id, value) {
    const item = mukItems.find(m => m.id === id);
    if (!item) return;
    const parsed = parseInt(value, 10);
    item.qty = isNaN(parsed) || parsed < 0 ? 0 : parsed;
    updateSummaryTotals();
    updatePreview();
    if (item.qty === 0) renderMukRows();
}

// ==========================================
// MODAL DETAIL DOKUMEN MUK / SPRINT / FORM
// ==========================================
function openProductDetailModal(id) {
    const item = mukItems.find(m => m.id === id);
    if (!item) return;
    activeDetailProductId = id;

    document.getElementById('detail-modal-category').textContent = item.detailCategory;
    document.getElementById('detail-modal-title').textContent = item.name;
    document.getElementById('detail-modal-badge').textContent = item.badge;
    document.getElementById('detail-modal-subtitle').textContent = item.name;
    document.getElementById('detail-modal-desc').textContent = item.shortDesc;
    document.getElementById('detail-list-count').textContent = `${item.detailList.length} Berkas`;
    document.getElementById('detail-modal-qty-input').value = item.qty;

    const imgWrap = document.getElementById('detail-modal-img-wrap');
    imgWrap.innerHTML = `
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" class="w-full h-full object-cover"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        <div class="hidden w-full h-full items-center justify-center">${buildProductFallbackSvg(item)}</div>
    `;

    const listEl = document.getElementById('detail-modal-checklist');
    listEl.innerHTML = item.detailList.map(line => `
        <div class="flex items-start gap-2.5 p-2 rounded-xl bg-white border border-slate-200">
            <span class="w-5 h-5 rounded-md bg-[#ECFDF5] border border-[#A7F3D0] text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 text-[10px]">
                <i class="fa-solid fa-check"></i>
            </span>
            <span class="text-xs font-medium text-slate-800 leading-snug">${escapeHtml(line)}</span>
        </div>
    `).join('');

    document.getElementById('product-detail-modal').classList.remove('hidden');
}

function closeProductDetailModal() {
    activeDetailProductId = null;
    document.getElementById('product-detail-modal').classList.add('hidden');
    renderMukRows();
}

function adjustDetailModalQty(delta) {
    if (!activeDetailProductId) return;
    adjustMukQty(activeDetailProductId, delta);
}

function setDetailModalQty(val) {
    if (!activeDetailProductId) return;
    const item = mukItems.find(m => m.id === activeDetailProductId);
    if (!item) return;
    const parsed = parseInt(val, 10);
    item.qty = isNaN(parsed) || parsed < 0 ? 0 : parsed;
    updateSummaryTotals();
    updatePreview();
}

// ==========================================
// CUSTOM MUK (SEKTOR LAIN)
// ==========================================
function renderCustomMukRows() {
    const container = document.getElementById('custom-muk-container');
    if (!container) return;
    container.innerHTML = '';

    customMukItems.forEach(item => {
        const isActive = item.name.trim() !== '' && item.qty > 0;
        const row = document.createElement('div');
        row.id = `custom-card-${item.id}`;
        row.className = `p-3 rounded-xl border transition-colors flex flex-col sm:flex-row sm:items-center gap-2.5 ${
            isActive
                ? 'bg-[#ECFDF5] border-emerald-600'
                : 'bg-white border-slate-300'
        }`;

        row.innerHTML = `
            <div class="flex-1 min-w-0">
                <input type="text" value="${escapeHtml(item.name)}"
                    placeholder="Contoh: MUK Operator Forklift / Skema Sektor Lain..."
                    oninput="updateCustomMukField('${item.id}', 'name', this.value)"
                    class="w-full min-h-[38px] px-3 py-2 bg-white border border-slate-800 rounded-xl text-xs text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none">
            </div>
            <div class="flex items-center justify-between sm:justify-end gap-1.5 shrink-0">
                <span class="text-[11px] font-semibold text-slate-600 sm:hidden">Jumlah:</span>
                <div class="flex items-center gap-1.5">
                    <button type="button" onclick="adjustCustomMukQty('${item.id}', -1)"
                        class="w-9 h-9 rounded-xl bg-white border border-slate-800 hover:bg-slate-100 text-slate-800 font-bold text-xs flex items-center justify-center">
                        <i class="fa-solid fa-minus text-[10px]"></i>
                    </button>
                    <input type="number" id="custom-qty-${item.id}" min="0" value="${item.qty}"
                        oninput="updateCustomMukField('${item.id}', 'qty', this.value)"
                        class="w-12 h-9 text-center bg-white border border-slate-800 rounded-xl text-xs font-extrabold text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none">
                    <button type="button" onclick="adjustCustomMukQty('${item.id}', 1)"
                        class="w-9 h-9 rounded-xl bg-emerald-600 hover:bg-emerald-700 border border-slate-800 text-white font-bold text-xs flex items-center justify-center">
                        <i class="fa-solid fa-plus text-[10px]"></i>
                    </button>
                    ${customMukItems.length > 1 ? `
                    <button type="button" onclick="removeCustomMukRow('${item.id}')" title="Hapus Baris"
                        class="w-9 h-9 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-600 text-rose-600 flex items-center justify-center ml-0.5">
                        <i class="fa-solid fa-trash-can text-xs"></i>
                    </button>` : ''}
                </div>
            </div>
        `;
        container.appendChild(row);
    });

    updateSummaryTotals();
}

function addCustomMukRow() {
    customMukItems.push({
        id: 'custom-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        sector: 'Sektor Lain',
        name: '',
        qty: 0
    });
    renderCustomMukRows();
}

function removeCustomMukRow(id) {
    customMukItems = customMukItems.filter(c => c.id !== id);
    renderCustomMukRows();
    updatePreview();
}

function adjustCustomMukQty(id, delta) {
    const item = customMukItems.find(c => c.id === id);
    if (!item) return;
    item.qty = Math.max(0, (parseInt(item.qty, 10) || 0) + delta);
    const qtyInput = document.getElementById(`custom-qty-${id}`);
    if (qtyInput) qtyInput.value = item.qty;
    updateCustomCardHighlight(id);
    updateSummaryTotals();
    updatePreview();
}

function updateCustomMukField(id, field, value) {
    const item = customMukItems.find(c => c.id === id);
    if (!item) return;
    if (field === 'qty') {
        const parsed = parseInt(value, 10);
        item.qty = isNaN(parsed) || parsed < 0 ? 0 : parsed;
    } else {
        item[field] = value;
    }
    updateCustomCardHighlight(id);
    updateSummaryTotals();
    updatePreview();
}

function updateCustomCardHighlight(id) {
    const item = customMukItems.find(c => c.id === id);
    const card = document.getElementById(`custom-card-${id}`);
    if (!item || !card) return;
    const isActive = item.name.trim() !== '' && item.qty > 0;
    card.className = `p-3 rounded-xl border transition-colors flex flex-col sm:flex-row sm:items-center gap-2.5 ${
        isActive
            ? 'bg-[#ECFDF5] border-emerald-600'
            : 'bg-white border-slate-300'
    }`;
}

function resetQuantities() {
    mukItems.forEach(item => { item.qty = 0; });
    customMukItems = [{ id: 'custom-1', sector: 'Sektor Lain', name: '', qty: 0 }];
    renderMukRows();
    renderCustomMukRows();
    updatePreview();
    showToast('Keranjang MUK berhasil dikosongkan.', 'info');
}

function updateSummaryTotals() {
    let totalJenis = 0;
    let totalEks = 0;

    mukItems.forEach(item => {
        if (item.qty > 0) {
            totalJenis++;
            totalEks += item.qty;
        }
    });

    customMukItems.forEach(c => {
        if (c.name.trim() !== '' && c.qty > 0) {
            totalJenis++;
            totalEks += c.qty;
        }
    });

    const jenisEl = document.getElementById('total-jenis');
    const eksEl = document.getElementById('total-eksemplar');
    const mobJenisEl = document.getElementById('mobile-total-jenis');
    const mobEksEl = document.getElementById('mobile-total-eksemplar');
    const headerBadgeEl = document.getElementById('header-cart-badge');

    if (jenisEl) jenisEl.textContent = totalJenis;
    if (eksEl) eksEl.textContent = totalEks;
    if (mobJenisEl) mobJenisEl.textContent = totalJenis;
    if (mobEksEl) mobEksEl.textContent = totalEks;
    if (headerBadgeEl) headerBadgeEl.textContent = totalEks;

    // Sinkronisasi status visual tombol "Pesan WA" (memperhatikan jam operasional 07.00-14.30 WIB & jumlah eks)
    const { isOpen } = isWithinOrderHours();
    const canSubmit = isOpen && totalEks > 0;
    const mobWaBtn = document.getElementById('mobile-send-wa-btn');
    const deskWaBtn = document.getElementById('desktop-send-wa-btn');
    if (mobWaBtn) {
        mobWaBtn.className = canSubmit
            ? 'min-h-[40px] px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white border border-slate-800 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all'
            : 'min-h-[40px] px-3.5 py-2 bg-[#F1F5F9] text-[#94A3B8] border border-[#CBD5E1] font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-not-allowed';
        mobWaBtn.innerHTML = isOpen
            ? '<i class="fa-brands fa-whatsapp text-sm"></i><span>Pesan WA</span>'
            : '<i class="fa-solid fa-lock text-xs"></i><span>Tutup</span>';
    }
    if (deskWaBtn) {
        deskWaBtn.className = canSubmit
            ? 'w-full min-h-[44px] py-3 px-4 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white border border-slate-800 font-bold text-xs sm:text-sm rounded-xl transition-all flex items-center justify-center gap-2'
            : 'w-full min-h-[44px] py-3 px-4 bg-[#F1F5F9] text-[#94A3B8] border border-[#CBD5E1] font-bold text-xs sm:text-sm rounded-xl transition-all flex items-center justify-center gap-2 cursor-not-allowed';
        deskWaBtn.innerHTML = isOpen
            ? '<i class="fa-brands fa-whatsapp text-lg"></i><span>Pesan Sekarang via WhatsApp</span>'
            : '<i class="fa-solid fa-lock text-sm"></i><span>Pemesanan Tutup (06.00–14.30 WIB)</span>';
    }
}

// ==========================================
// PENGIRIMAN, WHATSAPP PREVIEW & SUBMIT SHEET
// ==========================================
function toggleAlamatPengiriman() {
    const selected = document.querySelector('input[name="metode-pengambilan"]:checked')?.value;
    const wrapper = document.getElementById('alamat-pengiriman-wrapper');
    if (!wrapper) return;
    if (selected === 'Mohon Kirim ke Alamat') {
        wrapper.classList.remove('hidden');
    } else {
        wrapper.classList.add('hidden');
    }
    updatePreview();
}

function fillExampleAddress() {
    const alamatEl = document.getElementById('alamat-pengiriman');
    if (!alamatEl) return;
    alamatEl.value = `PENERIMA : Bapak. KHAERON SH.
Alamat   : Perumahan cempaka wangi regency, Blok A No. 21, Jln. Sultan Agung Tirtayasa Cempaka, Kec. Talun, Kab. Cirebon, Jawa Barat.
Tlp/Hp   : 0888 0873 6052`;
    handleProfileInput();
    showToast('Contoh format alamat berhasil diisi.', 'info');
}

function getFormattedTanggalIndo() {
    const now = new Date();
    const d = String(now.getDate()).padStart(2, '0');
    const m = BULAN_INDO[now.getMonth()];
    const y = now.getFullYear();
    return `${d} ${m} ${y}`;
}

function getTodayLocalISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function buildWhatsAppMessage() {
    const nama = (document.getElementById('nama-pemohon')?.value || '').trim() || '[Nama Asesor]';
    const hp = (document.getElementById('hp-pemohon')?.value || '').trim();
    const metode = document.querySelector('input[name="metode-pengambilan"]:checked')?.value || 'Diambil di Kantor LSP';
    const alamat = (document.getElementById('alamat-pengiriman')?.value || '').trim();
    const catatan = (document.getElementById('catatan-tambahan')?.value || '').trim();

    const itemLines = [];
    let no = 1;
    let grandTotal = 0;

    mukItems.forEach(item => {
        if (item.qty > 0) {
            const prefix = item.sector === 'SAWIT' ? '[Sektor Kelapa Sawit] ' : '';
            itemLines.push(`${no++}. ${prefix}${item.name} — ${item.qty} eks`);
            grandTotal += item.qty;
        }
    });

    customMukItems.forEach(c => {
        if (c.name.trim() !== '' && c.qty > 0) {
            itemLines.push(`${no++}. [${c.sector}] ${c.name.trim()} — ${c.qty} eks`);
            grandTotal += c.qty;
        }
    });

    if (itemLines.length === 0) {
        itemLines.push('(Belum ada perangkat MUK yang dipilih dari katalog)');
    }

    let text = `*PERMOHONAN STOK MUK & DOKUMEN LSP*\n`;
    text += `━━━━━━━━━━━━━━━━━━━━\n`;
    text += `Tanggal      : ${getFormattedTanggalIndo()}\n`;
    text += `Nama Asesor  : *${nama}*\n`;
    if (hp) text += `No. HP / WA  : ${hp}\n`;
    text += `\n*RINCIAN PERMOHONAN (${grandTotal} Eksemplar):*\n`;
    text += itemLines.join('\n') + `\n`;
    text += `\n*PENGAMBILAN / PENGIRIMAN:*\n`;
    text += `Metode : *${metode}*\n`;
    if (metode === 'Mohon Kirim ke Alamat' && alamat) {
        text += `${alamat}\n`;
    }
    if (catatan) {
        text += `\n*CATATAN TAMBAHAN:*\n${catatan}\n`;
    }
    text += `━━━━━━━━━━━━━━━━━━━━\n`;
    text += `_Dikirim melalui Katalog Permohonan Stok MUK LSP_`;

    return text;
}

function updatePreview() {
    const previewEl = document.getElementById('message-preview');
    if (previewEl) {
        previewEl.textContent = buildWhatsAppMessage();
    }
}

function validateForm() {
    let valid = true;
    const nama = (document.getElementById('nama-pemohon')?.value || '').trim();
    const metode = document.querySelector('input[name="metode-pengambilan"]:checked')?.value;
    const alamat = (document.getElementById('alamat-pengiriman')?.value || '').trim();

    const errNama = document.getElementById('error-nama');
    const errMuk = document.getElementById('error-muk');
    const errAlamat = document.getElementById('error-alamat');

    if (!nama) {
        errNama.classList.remove('hidden');
        valid = false;
    } else {
        errNama.classList.add('hidden');
    }

    const totalStd = mukItems.reduce((acc, m) => acc + (parseInt(m.qty, 10) || 0), 0);
    const totalCust = customMukItems.reduce((acc, c) => acc + (c.name.trim() !== '' ? (parseInt(c.qty, 10) || 0) : 0), 0);

    if (totalStd + totalCust <= 0) {
        errMuk.classList.remove('hidden');
        valid = false;
    } else {
        errMuk.classList.add('hidden');
    }

    if (metode === 'Mohon Kirim ke Alamat' && !alamat) {
        errAlamat.classList.remove('hidden');
        valid = false;
    } else {
        errAlamat.classList.add('hidden');
    }

    return valid;
}

function sendToWhatsApp() {
    const orderStatus = isWithinOrderHours();
    if (!orderStatus.isOpen) {
        updateOrderWindowUI();
        showToast(`Pemesanan hanya dibuka pukul 06.00 s/d 14.30 WIB (Sekarang ${orderStatus.timeText}).`, 'error');
        document.getElementById('order-hours-banner')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
    }

    if (!validateForm()) {
        showToast('Mohon lengkapi pilihan produk MUK atau data asesor terlebih dahulu.', 'error');
        document.getElementById('checkout-panel')?.scrollIntoView({ behavior: 'smooth' });
        return;
    }

    const message = buildWhatsAppMessage();
    const waUrl = `https://wa.me/${LOCKED_ADMIN_WA}?text=${encodeURIComponent(message)}`;
    const localDateISO = getTodayLocalISO();

    if (LOCKED_GOOGLE_SHEET_WEBAPP_URL && LOCKED_GOOGLE_SHEET_WEBAPP_URL.startsWith('http')) {
        const itemsMap = {};
        const sawitCustomList = [];
        mukItems.forEach(item => {
            if (item.qty > 0) {
                if (item.sector === 'SAWIT') {
                    sawitCustomList.push({ sector: 'Sektor Kelapa Sawit', name: item.name, qty: item.qty });
                } else {
                    itemsMap[item.id] = item.qty;
                }
            }
        });
        const cleanCustom = [
            ...sawitCustomList,
            ...customMukItems
                .filter(c => c.name.trim() !== '' && c.qty > 0)
                .map(c => ({ sector: c.sector, name: c.name.trim(), qty: c.qty }))
        ];

        const payload = {
            action: 'upsert',
            record: {
                id: 'ORD-' + Date.now(),
                tanggal: localDateISO,
                nama: document.getElementById('nama-pemohon').value.trim(),
                hp: document.getElementById('hp-pemohon').value.trim(),
                items: itemsMap,
                customItems: cleanCustom,
                metode: document.querySelector('input[name="metode-pengambilan"]:checked')?.value || 'Diambil di Kantor LSP',
                alamat: document.getElementById('alamat-pengiriman').value.trim(),
                catatan: document.getElementById('catatan-tambahan').value.trim(),
                status: 'Menunggu Disiapkan'
            }
        };

        try {
            fetch(LOCKED_GOOGLE_SHEET_WEBAPP_URL, {
                method: 'POST',
                mode: 'no-cors',
                keepalive: true,
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify(payload)
            });
            showToast('Data tercatat ke Google Sheets & membuka WhatsApp...', 'success');
        } catch (e) {
            showToast('Membuka WhatsApp Admin...', 'info');
        }
    }

    setTimeout(() => {
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        document.getElementById('success-sent-modal')?.classList.remove('hidden');
    }, 350);
}

function closeSuccessModal() {
    document.getElementById('success-sent-modal')?.classList.add('hidden');
}

function copyMessageText() {
    const text = buildWhatsAppMessage();
    const helper = document.getElementById('clipboard-helper');
    if (!helper) return;
    helper.value = text;
    helper.select();
    helper.setSelectionRange(0, 99999);
    try {
        document.execCommand('copy');
        showToast('Teks pesan WhatsApp berhasil disalin!', 'success');
    } catch (err) {
        showToast('Gagal menyalin teks pesan.', 'error');
    }
}

function resetForm() {
    const namaEl = document.getElementById('nama-pemohon');
    const hpEl = document.getElementById('hp-pemohon');
    const alamatEl = document.getElementById('alamat-pengiriman');
    const catatanEl = document.getElementById('catatan-tambahan');
    const radioAmbil = document.querySelector('input[name="metode-pengambilan"][value="Diambil di Kantor LSP"]');

    if (namaEl) namaEl.value = '';
    if (hpEl) hpEl.value = '';
    if (alamatEl) alamatEl.value = '';
    if (catatanEl) catatanEl.value = '';
    if (radioAmbil) radioAmbil.checked = true;

    ['error-nama', 'error-muk', 'error-alamat'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
    });

    mukItems.forEach(item => { item.qty = 0; });
    customMukItems = [{ id: 'custom-1', sector: 'Sektor Lain', name: '', qty: 0 }];
    syncSearchInputs('');
    setSectorFilter('ALL');
    renderCustomMukRows();
    toggleAlamatPengiriman();
    updatePreview();
    showToast('Formulir & keranjang berhasil direset.', 'info');
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const colors = {
        success: 'bg-emerald-600 text-white border-slate-800',
        error: 'bg-rose-600 text-white border-slate-800',
        info: 'bg-slate-900 text-white border-slate-800'
    };
    const icons = {
        success: 'fa-circle-check',
        error: 'fa-circle-exclamation',
        info: 'fa-circle-info'
    };
    const toast = document.createElement('div');
    toast.className = `toast-enter pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl border text-xs sm:text-sm font-semibold transition-all duration-300 ${colors[type] || colors.info}`;
    toast.innerHTML = `<i class="fa-solid ${icons[type] || icons.info}"></i><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-1');
        setTimeout(() => toast.remove(), 300);
    }, 3200);
}

function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}


// ==========================================
// ANIMASI PIXEL ART 16-BIT KANTOR MALAM HARI
// ==========================================
var pixelAnimStarted = false;
var pixelTick = 0;

function startPixelNightOfficeAnimation() {
    if (pixelAnimStarted) return;
    const canvas = document.getElementById('pixel-night-office-canvas');
    if (!canvas) return;
    pixelAnimStarted = true;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    function px(x, y, w, h, color) {
        ctx.fillStyle = color;
        ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    }

    function drawScene() {
        const closedScreen = document.getElementById('order-closed-screen');
        if (closedScreen && closedScreen.classList.contains('hidden')) {
            setTimeout(() => requestAnimationFrame(drawScene), 500);
            return;
        }

        pixelTick++;
        const frame = Math.floor(pixelTick / 8); // ~7-8 fps retro cadence

        // 1. Latar Dinding Kantor Malam & Lantai Kayu/Keramik 16-bit
        px(0, 0, 320, 128, '#162033');
        // Garis panel dinding
        for (let x = 0; x < 320; x += 32) {
            px(x, 0, 1, 128, '#1e293b');
        }
        px(0, 124, 320, 4, '#0f172a');

        // Lantai perspektif retro
        px(0, 128, 320, 48, '#27272a');
        for (let y = 128; y < 176; y += 12) {
            px(0, y, 320, 1, '#3f3f46');
        }
        for (let x = 0; x < 320; x += 24) {
            px(x, 128, 1, 48, '#3f3f46');
        }

        // 2. Jendela Malam (Kiri) dengan Bintang Berkelip & Bulan Sabit
        px(16, 16, 64, 56, '#0f172a'); // Bingkai luar
        px(19, 19, 58, 50, '#090d16'); // Langit malam
        // Bintang berkelip
        const star1 = (frame % 6 < 3) ? '#fde047' : '#94a3b8';
        const star2 = ((frame + 3) % 6 < 3) ? '#ffffff' : '#64748b';
        px(26, 26, 2, 2, star1);
        px(40, 34, 2, 2, star2);
        px(66, 24, 2, 2, star1);
        px(54, 46, 2, 2, star2);
        // Bulan sabit pixel
        px(58, 25, 10, 10, '#fef08a');
        px(62, 25, 8, 8, '#090d16');
        // Palang jendela
        px(47, 19, 2, 50, '#1e293b');
        px(19, 43, 58, 2, '#1e293b');
        // Cahaya bulan di lantai
        px(16, 132, 64, 18, 'rgba(148, 163, 184, 0.08)');

        // 3. Karung Goni di Sudut Kiri Bawah (Referensi "Bawa Karung Sendiri")
        px(24, 108, 26, 28, '#92400e');
        px(26, 110, 22, 24, '#b45309');
        px(30, 104, 14, 5, '#78350f'); // Ikat karung
        px(31, 107, 12, 2, '#fde047'); // Tali karung
        px(30, 116, 14, 2, '#78350f');

        // 4. Mesin Fotocopy Besar (Tengah-Kiri)
        // Badan utama
        px(82, 56, 72, 74, '#334155'); // Shadow outline
        px(84, 58, 68, 70, '#cbd5e1'); // Casing terang
        px(84, 96, 68, 32, '#94a3b8'); // Bagian bawah lebih gelap
        // Tutup scanner atas
        px(82, 50, 72, 8, '#475569');
        px(84, 51, 68, 5, '#e2e8f0');
        // Kaca & celah
        px(88, 62, 42, 16, '#1e293b');
        px(90, 64, 38, 12, '#0f172a');
        // Lampu scanner bergerak pelan (idle standby)
        const ledBlink = (frame % 8 < 4);
        px(136, 62, 12, 14, '#1e293b'); // Panel kontrol
        px(138, 64, 8, 4, '#38bdf8');  // Layar LCD kecil
        px(138, 70, 3, 3, ledBlink ? '#10b981' : '#064e3b'); // LED hijau
        px(143, 70, 3, 3, '#ef4444'); // LED merah standby
        // Laci kertas
        px(90, 100, 56, 10, '#cbd5e1');
        px(110, 104, 16, 2, '#475569');
        px(90, 114, 56, 10, '#cbd5e1');
        px(110, 118, 16, 2, '#475569');
        // Tray samping + tumpukan kertas MUK
        px(68, 80, 16, 4, '#64748b');
        px(70, 74, 12, 6, '#f8fafc');
        // Roda mesin
        px(88, 128, 6, 4, '#0f172a');
        px(142, 128, 6, 4, '#0f172a');

        // 5. Jin Biru Memakai Sorban, Duduk Santai Ngopi (Tengah-Kanan)
        const bob = (frame % 4 < 2) ? 0 : 1; // Animasi napas santai
        // Bangku / dudukan
        px(172, 114, 28, 4, '#78350f');
        px(175, 118, 4, 14, '#451a03');
        px(193, 118, 4, 14, '#451a03');

        // Ekor/aura jin melayang tipis di bawah
        px(178, 110 + bob, 16, 4, '#0284c7');

        // Badan & Rompi Jin
        px(174, 82 + bob, 24, 28, '#0284c7'); // Kulit biru
        px(176, 84 + bob, 20, 24, '#38bdf8'); // Highlight biru cerah
        px(174, 86 + bob, 24, 16, '#065f46'); // Rompi emerald LSP!
        px(182, 86 + bob, 8, 16, '#38bdf8');  // Dada terbuka
        px(174, 102 + bob, 24, 4, '#eab308'); // Sabuk emas

        // Kepala Jin Biru
        px(177, 62 + bob, 18, 20, '#0284c7');
        px(179, 64 + bob, 14, 16, '#38bdf8');
        // Mata santai (berkedip setiap beberapa detik)
        const eyeBlink = (frame % 16 === 0);
        if (eyeBlink) {
            px(181, 71 + bob, 4, 1, '#0f172a');
            px(187, 71 + bob, 4, 1, '#0f172a');
        } else {
            px(181, 70 + bob, 3, 2, '#0f172a');
            px(188, 70 + bob, 3, 2, '#0f172a');
        }
        // Senyum & janggut kecil
        px(183, 75 + bob, 6, 2, '#0f172a');
        px(184, 79 + bob, 4, 3, '#0f172a');

        // Sorban Putih + Aksen Emerald & Permata Emas
        px(174, 52 + bob, 24, 12, '#f8fafc');
        px(176, 50 + bob, 20, 4, '#e2e8f0');
        px(174, 58 + bob, 24, 3, '#10b981'); // Pita emerald
        px(184, 53 + bob, 4, 5, '#facc15');  // Permata emas di sorban
        px(185, 54 + bob, 2, 3, '#ef4444');

        // Tangan & Gelas Kopi Hangat
        px(196, 88 + bob, 10, 6, '#38bdf8'); // Lengan kanan
        px(204, 84 + bob, 9, 10, '#f8fafc'); // Gelas kopi putih
        px(213, 86 + bob, 3, 6, '#cbd5e1');  // Gagang gelas
        px(205, 84 + bob, 7, 2, '#451a03');  // Kopi hitam di dalam

        // Asap Kopi Mengepul (Looping naik & memudar)
        const steamPhase = frame % 6;
        const sY1 = 80 - steamPhase * 2;
        const sY2 = 74 - ((steamPhase + 2) % 6) * 2;
        const sX1 = 207 + ((steamPhase % 2 === 0) ? 0 : 1);
        const sX2 = 209 - ((steamPhase % 2 === 0) ? 0 : 1);
        px(sX1, sY1, 2, 3, 'rgba(248, 250, 252, 0.8)');
        px(sX2, sY2, 2, 3, 'rgba(226, 232, 240, 0.45)');

        // Meja kecil di samping jin (tempat cemilan / kopi)
        px(202, 106, 24, 4, '#92400e');
        px(206, 110, 3, 22, '#78350f');
        px(219, 110, 3, 22, '#78350f');

        // 6. Tanda Warning Kuning Segitiga Berkedip (Kanan)
        const warnOn = (frame % 6 < 4);
        // Tiang penyangga
        px(262, 108, 4, 24, '#475569');
        px(254, 130, 20, 4, '#334155');

        // Cahaya kuning di lantai saat menyala
        if (warnOn) {
            px(242, 132, 44, 10, 'rgba(250, 204, 21, 0.16)');
        }

        // Segitiga Warning Kuning Pixel
        const triColor = warnOn ? '#facc15' : '#854d0e';
        const triBorder = '#0f172a';
        for (let row = 0; row < 24; row++) {
            const halfW = Math.floor((row / 24) * 16) + 1;
            px(264 - halfW - 1, 84 + row, (halfW * 2) + 2, 1, triBorder);
            if (row > 1 && row < 22) {
                px(264 - halfW + 1, 84 + row, Math.max(1, (halfW * 2) - 2), 1, triColor);
            }
        }
        // Tanda seru (!) di tengah segitiga
        px(263, 91, 2, 9, '#0f172a');
        px(263, 102, 2, 2, '#0f172a');

        setTimeout(() => requestAnimationFrame(drawScene), 110);
    }

    requestAnimationFrame(drawScene);
}


// Inisialisasi aplikasi setelah seluruh variabel dan fungsi terdefinisi
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
