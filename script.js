// Konfigurasi Tailwind CSS
if (typeof tailwind !== 'undefined') {
    tailwind.config = {
        theme: {
            extend: {
                fontFamily: {
                    sans: ['Inter', 'sans-serif'],
                },
                colors: {
                    primary: {
                        50: '#f3f2ff',
                        100: '#e7e5ff',
                        500: '#7267ef',
                        600: '#5e52e8',
                        700: '#4c40d6',
                        900: '#27207a',
                    },
                    whatsapp: {
                        500: '#25D366',
                        600: '#128C7E',
                        700: '#075E54',
                        bg: '#EFEAE2',
                        bubble: '#D9FDD3'
                    }
                }
            }
        }
    };
}

// Nomor WhatsApp resmi Admin / Logistik MUK LSP yang dikunci permanen
const LOCKED_ADMIN_WA = '6281388326646';
// Web App URL Google Apps Script yang dikunci permanen (tidak mengubah code.gs)
const LOCKED_GOOGLE_SHEET_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbwzeNohXJxV1_681mSzBNJWcWWsbQmmqPF6_M7xG63GgPL2NbNs2dMzCUThizQEKMh3/exec';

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
        fallbackColor: '#4b6b88',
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
        fallbackColor: '#466985',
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
        fallbackColor: '#5c7c99',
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
        fallbackColor: '#2563eb',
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
        fallbackColor: '#2563eb',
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
        fallbackColor: '#2563eb',
        shortDesc: 'Paket dokumen administrasi pelaksanaan uji kompetensi skema Babysitter (5 berkas utama).',
        detailList: DETAIL_CONTENT_SPRINT,
        qty: 0
    },
    {
        id: 'sawit-penanaman',
        name: 'MUK Pelaksana Penanaman',
        sector: 'SAWIT',
        badge: 'Sektor Kelapa Sawit',
        detailCategory: 'Kategori MUK • Sektor Kelapa Sawit',
        image: 'image/Penanaman.jpeg',
        fallbackColor: '#4d9221',
        shortDesc: 'Buku Dokumen Materi Uji Kompetensi Skema Pelaksana Penanaman Kelapa Sawit (12 Formulir FR).',
        detailList: DETAIL_CONTENT_MUK,
        qty: 0
    },
    {
        id: 'sawit-panen',
        name: 'MUK Pelaksanaan Panen',
        sector: 'SAWIT',
        badge: 'Sektor Kelapa Sawit',
        detailCategory: 'Kategori MUK • Sektor Kelapa Sawit',
        image: 'image/Pemanenan.jpeg',
        fallbackColor: '#4d9221',
        shortDesc: 'Buku Dokumen Materi Uji Kompetensi Skema Pelaksana Panen Kelapa Sawit (12 Formulir FR).',
        detailList: DETAIL_CONTENT_MUK,
        qty: 0
    },
    {
        id: 'sawit-pemeliharaan',
        name: 'MUK Pemeliharaan Kelapa Sawit',
        sector: 'SAWIT',
        badge: 'Sektor Kelapa Sawit',
        detailCategory: 'Kategori MUK • Sektor Kelapa Sawit',
        image: 'image/Pemeliharaan.jpeg',
        fallbackColor: '#4d9221',
        shortDesc: 'Buku Dokumen Materi Uji Kompetensi Skema Pemelihara Tanaman Kelapa Sawit (12 Formulir FR).',
        detailList: DETAIL_CONTENT_MUK,
        qty: 0
    },
    {
        id: 'sawit-kerani',
        name: 'MUK Kerani Perkebunan Kelapa Sawit',
        sector: 'SAWIT',
        badge: 'Sektor Kelapa Sawit',
        detailCategory: 'Kategori MUK • Sektor Kelapa Sawit',
        image: 'image/kirani.jpeg',
        fallbackColor: '#4d9221',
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
        fallbackColor: '#0284c7',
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
        fallbackColor: '#d97706',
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

document.addEventListener('DOMContentLoaded', () => {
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
});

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
        ALL: { icon: 'fa-solid fa-border-all', color: 'text-primary-600', label: 'Semua Katalog (12)' },
        DOMESTIK: { icon: 'fa-solid fa-house-user', color: 'text-primary-600', label: 'Pekerja Domestik' },
        SAWIT: { icon: 'fa-solid fa-seedling', color: 'text-emerald-600', label: 'Sektor Kelapa Sawit' },
        UMUM: { icon: 'fa-solid fa-file-lines', color: 'text-amber-600', label: 'Formulir TUK & Sertifikat' },
        CUSTOM: { icon: 'fa-solid fa-plus', color: 'text-slate-500', label: 'Sektor Lain' }
    };

    Object.entries(tabConfig).forEach(([key, cfg]) => {
        const btn = document.getElementById(`sector-tab-${key}`);
        if (!btn) return;
        if (key === filter) {
            btn.className = 'px-4 py-2 rounded-xl text-xs font-bold bg-primary-600 text-white shadow-sm shadow-primary-600/20 whitespace-nowrap transition-all flex items-center gap-1.5';
            btn.innerHTML = `<i class="${cfg.icon}"></i><span>${cfg.label}</span>`;
        } else {
            btn.className = 'px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 whitespace-nowrap transition-all flex items-center gap-1.5';
            btn.innerHTML = `<i class="${cfg.icon} ${cfg.color}"></i><span>${cfg.label}</span>`;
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
        <div class="w-full h-full flex flex-col items-center justify-center p-4 text-center" style="background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);">
            <div class="w-24 h-32 rounded-r-lg rounded-l-xs shadow-md border-l-4 flex flex-col justify-between p-2.5 bg-white text-left" style="border-color: ${item.fallbackColor};">
                <span class="text-[8px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded text-white self-start" style="background:${item.fallbackColor};">BNSP</span>
                <div>
                    <div class="text-[10px] font-extrabold text-slate-900 leading-tight">${escapeHtml(item.name)}</div>
                    <div class="text-[8px] text-slate-500 mt-0.5">Dokumen MUK LSP</div>
                </div>
                <div class="h-1 w-10 rounded-full" style="background:${item.fallbackColor};"></div>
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
            <div class="col-span-full p-8 text-center bg-white rounded-2xl border border-dashed border-slate-300 space-y-2">
                <i class="fa-solid fa-box-open text-2xl text-slate-400"></i>
                <p class="text-xs font-semibold text-slate-700">Perangkat MUK tidak ditemukan untuk pencarian "${escapeHtml(currentSearchQuery)}".</p>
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
        card.className = `group bg-white rounded-2xl border overflow-hidden flex flex-col justify-between transition-all duration-200 ${
            isSelected
                ? 'border-emerald-500 ring-2 ring-emerald-500/20 shadow-md'
                : 'border-slate-200/90 hover:border-primary-300 hover:shadow-md'
        }`;

        const badgeStyle = item.sector === 'DOMESTIK'
            ? 'bg-primary-600/90 text-white'
            : (item.sector === 'SAWIT'
                ? 'bg-emerald-600/90 text-white'
                : 'bg-amber-600/90 text-white');

        card.innerHTML = `
            <div>
                <!-- Area Foto Produk Sampul -->
                <div class="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                    <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}"
                        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                    <div class="hidden w-full h-full items-center justify-center">
                        ${buildProductFallbackSvg(item)}
                    </div>

                    <!-- Badge Kategori Pojok Kiri Atas -->
                    <span class="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg text-[10px] font-bold shadow-xs backdrop-blur-xs ${badgeStyle}">
                        ${escapeHtml(item.badge)}
                    </span>

                    <!-- Badge Terpilih Pojok Kanan Atas -->
                    ${isSelected ? `
                    <span class="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-lg text-[10px] font-extrabold bg-emerald-600 text-white shadow-sm flex items-center gap-1">
                        <i class="fa-solid fa-check"></i> ${item.qty} Set
                    </span>` : ''}

                    <!-- Overlay Tombol Detail Cepat saat Hover -->
                    <button type="button" onclick="openProductDetailModal('${item.id}')"
                        class="absolute bottom-2.5 right-2.5 px-2.5 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-900 text-white text-[11px] font-semibold backdrop-blur-xs flex items-center gap-1.5 shadow-sm transition-all">
                        <i class="fa-solid fa-eye text-amber-300"></i>
                        <span>Detail (${item.detailList.length} isi)</span>
                    </button>
                </div>

                <!-- Info Produk -->
                <div class="p-4">
                    <h3 class="font-extrabold text-slate-900 text-sm leading-snug line-clamp-1" title="${escapeHtml(item.name)}">
                        ${escapeHtml(item.name)}
                    </h3>
                    <p class="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                        ${escapeHtml(item.shortDesc)}
                    </p>
                </div>
            </div>

            <!-- Footer Aksi Kartu: Detail + Pesan / Qty -->
            <div class="px-4 pb-4 pt-1 flex items-center justify-between gap-2">
                <button type="button" onclick="openProductDetailModal('${item.id}')"
                    class="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-[0.98] text-slate-700 font-bold text-xs transition-all flex items-center gap-1.5 shrink-0">
                    <i class="fa-solid fa-list-ul text-primary-600"></i>
                    <span>Detail</span>
                </button>

                ${isSelected ? `
                <div class="flex items-center gap-1 bg-emerald-50 border border-emerald-300 rounded-xl p-1">
                    <button type="button" onclick="adjustMukQty('${item.id}', -1)" aria-label="Kurangi"
                        class="w-8 h-8 rounded-lg bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs flex items-center justify-center shadow-2xs">
                        <i class="fa-solid fa-minus text-[10px]"></i>
                    </button>
                    <input type="number" id="qty-input-${item.id}" min="0" value="${item.qty}"
                        oninput="setMukQty('${item.id}', this.value)"
                        class="w-10 h-8 text-center bg-transparent text-xs font-extrabold text-emerald-950 outline-none">
                    <button type="button" onclick="adjustMukQty('${item.id}', 1)" aria-label="Tambah"
                        class="w-8 h-8 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center shadow-2xs">
                        <i class="fa-solid fa-plus text-[10px]"></i>
                    </button>
                </div>
                ` : `
                <button type="button" onclick="adjustMukQty('${item.id}', 1)"
                    class="flex-1 py-2.5 px-3.5 rounded-xl bg-primary-600 hover:bg-primary-700 active:scale-[0.98] text-white font-bold text-xs shadow-sm shadow-primary-600/20 transition-all flex items-center justify-center gap-1.5">
                    <i class="fa-solid fa-cart-plus"></i>
                    <span>+ Pesan</span>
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
        <div class="flex items-start gap-2.5 p-2 rounded-xl bg-white border border-slate-200/70">
            <span class="w-5 h-5 rounded-md bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 text-[10px]">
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
        row.className = `p-3 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center gap-2.5 ${
            isActive
                ? 'bg-emerald-50/80 border-emerald-400 shadow-2xs'
                : 'bg-slate-50/70 border-slate-200'
        }`;

        row.innerHTML = `
            <div class="flex-1 min-w-0">
                <input type="text" value="${escapeHtml(item.name)}"
                    placeholder="Contoh: MUK Operator Forklift / Skema Sektor Lain..."
                    oninput="updateCustomMukField('${item.id}', 'name', this.value)"
                    class="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none">
            </div>
            <div class="flex items-center justify-between sm:justify-end gap-1.5 shrink-0">
                <span class="text-[11px] font-medium text-slate-500 sm:hidden">Jumlah:</span>
                <div class="flex items-center gap-1.5">
                    <button type="button" onclick="adjustCustomMukQty('${item.id}', -1)"
                        class="w-8 h-8 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center">
                        <i class="fa-solid fa-minus text-[10px]"></i>
                    </button>
                    <input type="number" id="custom-qty-${item.id}" min="0" value="${item.qty}"
                        oninput="updateCustomMukField('${item.id}', 'qty', this.value)"
                        class="w-12 h-8 text-center bg-white border border-slate-300 rounded-lg text-xs font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none">
                    <button type="button" onclick="adjustCustomMukQty('${item.id}', 1)"
                        class="w-8 h-8 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center">
                        <i class="fa-solid fa-plus text-[10px]"></i>
                    </button>
                    ${customMukItems.length > 1 ? `
                    <button type="button" onclick="removeCustomMukRow('${item.id}')" title="Hapus Baris"
                        class="w-8 h-8 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 flex items-center justify-center ml-1">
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
    card.className = `p-3 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center gap-2.5 ${
        isActive
            ? 'bg-emerald-50/80 border-emerald-400 shadow-2xs'
            : 'bg-slate-50/70 border-slate-200'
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
    alamatEl.value = `PENERIMA : Bapak. KHAERON SH.\nAlamat   : Perumahan cempaka wangi regency, Blok A No. 21, Jln. Sultan Agung Tirtayasa Cempaka, Kec. Talun, Kab. Cirebon, Jawa Barat.\nTlp/Hp   : 0888 0873 6052`;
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
        success: 'bg-emerald-600 text-white border-emerald-700',
        error: 'bg-rose-600 text-white border-rose-700',
        info: 'bg-slate-800 text-white border-slate-900'
    };
    const icons = {
        success: 'fa-circle-check',
        error: 'fa-circle-exclamation',
        info: 'fa-circle-info'
    };
    const toast = document.createElement('div');
    toast.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg border text-xs sm:text-sm font-medium transition-all duration-300 ${colors[type] || colors.info}`;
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
// PWA: REGISTRASI SERVICE WORKER & INSTALL PROMPT
// ==========================================
let deferredInstallPrompt = null;

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
}

window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    const installBtn = document.getElementById('pwa-install-btn');
    if (installBtn) {
        installBtn.classList.remove('hidden');
        installBtn.classList.add('inline-flex');
    }
});

window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    const installBtn = document.getElementById('pwa-install-btn');
    if (installBtn) {
        installBtn.classList.add('hidden');
        installBtn.classList.remove('inline-flex');
    }
    showToast('Aplikasi Katalog Stok MUK berhasil diinstal!', 'success');
});

async function installPwaApp() {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    const installBtn = document.getElementById('pwa-install-btn');
    if (installBtn) {
        installBtn.classList.add('hidden');
        installBtn.classList.remove('inline-flex');
    }
}