'use strict';

// Nomor WhatsApp resmi Admin / Logistik MUK LSP yang dikunci permanen
const LOCKED_ADMIN_WA = '6281388326646';

// Web App URL Google Apps Script yang dikunci permanen
const LOCKED_GOOGLE_SHEET_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbwzeNohXJxV1_681mSzBNJWcWWsbQmmqPF6_M7xG63GgPL2NbNs2dMzCUThizQEKMh3/exec';

// Daftar item MUK & Dokumen standar + metadata visual sampul buku
const DEFAULT_MUK_LIST = [
    {
        id: 'housekeeper',
        name: 'Dokumen MUK Housekeeper',
        waName: 'MUK Housekeeper',
        sector: 'DOMESTIK',
        badge: 'Sertifikasi BNSP',
        badgeStyle: 'bg-[#2d4373] text-white',
        coverTheme: 'domestik',
        coverLabel: 'MUK HOUSEKEEPER',
        desc: 'Perangkat Materi Uji Kompetensi (MUK) lengkap skema Housekeeper untuk asesmen sertifikasi kompetensi pekerja domestik.',
        qty: 0
    },
    {
        id: 'caretaker',
        name: 'Dokumen MUK Caretaker',
        waName: 'MUK Caretaker',
        sector: 'DOMESTIK',
        badge: 'Sertifikasi BNSP',
        badgeStyle: 'bg-[#2d4373] text-white',
        coverTheme: 'domestik',
        coverLabel: 'MUK CARETAKER',
        desc: 'Perangkat Materi Uji Kompetensi (MUK) skema Caretaker (perawat lansia/pendamping) sesuai standar SKKNI.',
        qty: 0
    },
    {
        id: 'babysitter',
        name: 'Dokumen MUK Babysitter',
        waName: 'MUK Babysitter',
        sector: 'DOMESTIK',
        badge: 'Sertifikasi BNSP',
        badgeStyle: 'bg-[#2d4373] text-white',
        coverTheme: 'domestik',
        coverLabel: 'MUK BABYSITTER',
        desc: 'Perangkat Materi Uji Kompetensi (MUK) skema Babysitter mencakup observasi praktik, pertanyaan lisan, dan daftar periksa.',
        qty: 0
    },
    {
        id: 'sawit-kerani',
        name: 'Kerani Perkebunan Kelapa Sawit',
        waName: 'MUK Kerani Perkebunan Kelapa Sawit',
        sector: 'SAWIT',
        badge: 'Skema Sawit',
        badgeStyle: 'bg-[#2e7d4f] text-white',
        coverTheme: 'sawit',
        coverLabel: 'KERANI PERKEBUNAN',
        desc: 'Materi Uji Kompetensi skema Kerani Perkebunan Kelapa Sawit untuk pencatatan administrasi panen dan operasional kebun.',
        qty: 0
    },
    {
        id: 'sawit-panen',
        name: 'Pelaksana Panen Kelapa Sawit',
        waName: 'MUK Pelaksanaan Panen',
        sector: 'SAWIT',
        badge: 'Skema Sawit',
        badgeStyle: 'bg-[#2e7d4f] text-white',
        coverTheme: 'sawit',
        coverLabel: 'PELAKSANA PANEN',
        desc: 'Materi Uji Kompetensi skema Pelaksanaan Panen Kelapa Sawit sesuai standar keselamatan dan mutu buah panen.',
        qty: 0
    },
    {
        id: 'sawit-penanaman',
        name: 'Pelaksana Penanaman Sawit',
        waName: 'MUK Pelaksana Penanaman',
        sector: 'SAWIT',
        badge: 'Sertifikasi BNSP',
        badgeStyle: 'bg-[#2e7d4f] text-white',
        coverTheme: 'sawit',
        coverLabel: 'PELAKSANA PENANAMAN',
        desc: 'Materi Uji Kompetensi skema Pelaksana Penanaman Kelapa Sawit dari persiapan lahan hingga penanaman bibit.',
        qty: 0
    },
    {
        id: 'sawit-pemeliharaan',
        name: 'Pemeliharaan Kelapa Sawit',
        waName: 'MUK Pemeliharaan Kelapa Sawit',
        sector: 'SAWIT',
        badge: 'Sertifikasi BNSP',
        badgeStyle: 'bg-[#2e7d4f] text-white',
        coverTheme: 'sawit',
        coverLabel: 'PEMELIHARAAN SAWIT',
        desc: 'Materi Uji Kompetensi skema Pemeliharaan Tanaman Kelapa Sawit meliputi pemupukan, pengendalian gulma, dan perawatan.',
        qty: 0
    },
    {
        id: 'verifikasi-tuk',
        name: 'Form & Daftar Hadir / Verifikasi TUK',
        waName: 'Verifikasi TUK',
        sector: 'UMUM',
        badge: 'Dokumen Resmi',
        badgeStyle: 'bg-[#2e7d4f] text-white',
        coverTheme: 'form',
        coverLabel: 'VERIFIKASI TUK',
        desc: 'Formulir verifikasi Tempat Uji Kompetensi (TUK), berita acara kesiapan uji, dan daftar hadir peserta/asesor.',
        qty: 0
    },
    {
        id: 'sprint-housekeeper',
        name: 'Sprint Housekeeper',
        waName: 'Sprint Housekeeper',
        sector: 'DOMESTIK',
        badge: 'Dokumen Tugas',
        badgeStyle: 'bg-[#2d4373] text-white',
        coverTheme: 'form',
        coverLabel: 'SPRINT HOUSEKEEPER',
        desc: 'Dokumen Surat Perintah Tugas (Sprint) khusus pelaksanaan uji kompetensi skema Housekeeper.',
        qty: 0
    },
    {
        id: 'sprint-caretaker',
        name: 'Sprint Caretaker',
        waName: 'Sprint Caretaker',
        sector: 'DOMESTIK',
        badge: 'Dokumen Tugas',
        badgeStyle: 'bg-[#2d4373] text-white',
        coverTheme: 'form',
        coverLabel: 'SPRINT CARETAKER',
        desc: 'Dokumen Surat Perintah Tugas (Sprint) khusus pelaksanaan uji kompetensi skema Caretaker.',
        qty: 0
    },
    {
        id: 'sprint-baby',
        name: 'Sprint Babysitter',
        waName: 'Sprint Baby',
        sector: 'DOMESTIK',
        badge: 'Dokumen Tugas',
        badgeStyle: 'bg-[#2d4373] text-white',
        coverTheme: 'form',
        coverLabel: 'SPRINT BABYSITTER',
        desc: 'Dokumen Surat Perintah Tugas (Sprint) khusus pelaksanaan uji kompetensi skema Babysitter.',
        qty: 0
    },
    {
        id: 'tanda-terima-sertifikat',
        name: 'Form Tanda Terima Sertifikat',
        waName: 'Form Tanda Terima Sertifikat',
        sector: 'UMUM',
        badge: 'Dokumen Resmi',
        badgeStyle: 'bg-[#2e7d4f] text-white',
        coverTheme: 'form',
        coverLabel: 'TANDA TERIMA',
        desc: 'Formulir resmi serah terima sertifikat kompetensi kepada asesi atau lembaga pengirim.',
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
    showToast(`Paket lengkap ${schemeKey.toUpperCase()} (+5 set) ditambahkan!`, 'success');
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
    toast.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg border text-[13px] font-medium transition-opacity duration-300 ${colors[type] || colors.info}`;
    toast.innerHTML = `<i class="fa-solid ${icons[type] || icons.info}"></i><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('opacity-0');
        setTimeout(() => toast.remove(), 300);
    }, 3200);
}

function setSectorFilter(filter) {
    activeSectorFilter = filter;
    ['ALL', 'DOMESTIK', 'SAWIT', 'UMUM', 'CUSTOM'].forEach(key => {
        const btn = document.getElementById(`sector-tab-${key}`);
        if (!btn) return;
        if (key === filter) {
            btn.className = 'px-4 py-1.5 rounded-full text-[13px] font-semibold bg-navy-600 text-white border border-navy-600 transition-colors whitespace-nowrap';
        } else {
            btn.className = 'px-4 py-1.5 rounded-full text-[13px] font-medium bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 transition-colors whitespace-nowrap';
        }
    });

    const mukContainer = document.getElementById('muk-items-container');
    if (filter === 'CUSTOM') {
        mukContainer.classList.add('hidden');
        document.getElementById('custom-muk-section')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
        mukContainer.classList.remove('hidden');
        renderMukRows();
    }
}

/* Membuat tampilan sampul buku 3D MUK sesuai kategori seperti di gambar */
function buildBookCoverHtml(item) {
    if (item.coverTheme === 'sawit') {
        return `
            <div class="muk-book-cover">
                <div class="h-5 px-2.5 bg-white flex items-center justify-between border-b border-slate-200">
                    <span class="text-[7px] font-extrabold tracking-tight text-emerald-800">BNSP</span>
                    <span class="text-[6px] font-semibold text-slate-400">LSP</span>
                </div>
                <div class="flex-1 bg-gradient-to-br from-emerald-700 via-green-600 to-lime-600 p-2.5 flex flex-col justify-between relative">
                    <div class="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center text-white/90 ml-auto">
                        <i class="fa-solid fa-seedling text-sm"></i>
                    </div>
                    <div class="bg-[#2a6f47]/95 -mx-2.5 -mb-2.5 px-2.5 py-2 border-t border-lime-300/40">
                        <span class="block text-[7px] font-semibold uppercase tracking-wider text-lime-200">DOKUMEN MUK</span>
                        <span class="block text-[9px] font-extrabold text-white leading-tight mt-0.5">${escapeHtml(item.coverLabel)}</span>
                    </div>
                </div>
            </div>
        `;
    }

    if (item.coverTheme === 'form') {
        return `
            <div class="muk-book-cover p-2.5 flex flex-col justify-between bg-white">
                <div class="text-center border-b border-slate-200 pb-1.5">
                    <div class="w-6 h-6 rounded-full bg-navy-600/10 text-navy-600 mx-auto flex items-center justify-center mb-1">
                        <i class="fa-solid fa-file-lines text-[10px]"></i>
                    </div>
                    <span class="block text-[7px] font-bold text-slate-700 uppercase">FORMULIR LSP</span>
                </div>
                <div class="space-y-1.5 my-auto py-1">
                    <div class="h-1.5 bg-slate-200 rounded w-full"></div>
                    <div class="h-1.5 bg-slate-200 rounded w-5/6"></div>
                    <div class="grid grid-cols-3 gap-1 pt-1">
                        <div class="h-4 border border-slate-300 rounded-xs bg-slate-50"></div>
                        <div class="h-4 border border-slate-300 rounded-xs bg-slate-50"></div>
                        <div class="h-4 border border-slate-300 rounded-xs bg-slate-50"></div>
                    </div>
                    <div class="h-1.5 bg-slate-200 rounded w-4/6"></div>
                </div>
                <div class="text-center pt-1 border-t border-slate-100">
                    <span class="text-[8px] font-extrabold text-navy-600">${escapeHtml(item.coverLabel)}</span>
                </div>
            </div>
        `;
    }

    // Default: Tema Pekerja Domestik (Biru Abu-abu BNSP seperti gambar)
    const iconMap = {
        housekeeper: 'fa-broom',
        caretaker: 'fa-hand-holding-heart',
        babysitter: 'fa-baby-carriage'
    };
    const iconClass = iconMap[item.id] || 'fa-book-open';

    return `
        <div class="muk-book-cover">
            <div class="h-5 px-2.5 bg-white flex items-center justify-between border-b border-slate-200">
                <span class="text-[7px] font-bold text-rose-700">LSP</span>
                <span class="text-[7px] font-extrabold tracking-tight text-navy-600">BNSP</span>
            </div>
            <div class="flex-1 bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 flex flex-col justify-between relative">
                <div class="flex-1 flex items-center justify-center text-navy-600/35">
                    <i class="fa-solid ${iconClass} text-3xl"></i>
                </div>
                <div class="bg-[#6b8299]/95 px-2.5 py-2.5 text-center backdrop-blur-xs">
                    <span class="block text-[9px] font-extrabold tracking-wide text-white leading-none">DOKUMEN</span>
                    <span class="block text-[7.5px] font-semibold text-slate-100 mt-1 leading-tight">${escapeHtml(item.coverLabel)}</span>
                </div>
            </div>
        </div>
    `;
}

function buildCatalogCardInnerHtml(item) {
    const isSelected = item.qty > 0;

    return `
        <!-- Area Atas: Preview Sampul Buku + Badge Pojok Kanan Atas -->
        <div class="bg-[#eef1f6] pt-8 pb-5 px-4 flex items-center justify-center relative border-b border-slate-200/70">
            <span class="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold shadow-2xs ${item.badgeStyle}">
                ${escapeHtml(item.badge)}
            </span>
            ${buildBookCoverHtml(item)}
        </div>

        <!-- Area Bawah: Judul, Sub-label & Tombol Aksi -->
        <div class="p-4 flex-1 flex flex-col justify-between bg-white">
            <div>
                <h3 class="font-display font-bold text-slate-900 text-[15px] leading-snug line-clamp-2">
                    ${escapeHtml(item.name)}
                </h3>
                <p class="text-[13px] text-slate-500 mt-1 flex items-center gap-1.5">
                    <i class="fa-regular fa-file-pdf text-rose-500 text-xs"></i>
                    <span>Dokumen PDF / Cetak</span>
                </p>
            </div>

            <!-- Baris 2 Tombol Sejajar (Lihat Detail & Pesan Sekarang / Stepper) -->
            <div class="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
                <button type="button" onclick="openDetailModal('${item.id}')"
                    class="flex-1 h-9 px-2.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 font-semibold text-[12px] sm:text-[13px] transition-colors whitespace-nowrap">
                    Lihat Detail
                </button>

                ${isSelected ? `
                    <div class="flex items-center gap-1 shrink-0">
                        <div class="flex items-center h-9 rounded-lg border border-slate-300 bg-white overflow-hidden">
                            <button type="button" onclick="adjustMukQty('${item.id}', -1)" aria-label="Kurangi"
                                class="w-7 h-full hover:bg-slate-100 text-slate-700 flex items-center justify-center transition-colors">
                                <i class="fa-solid fa-minus text-[10px]"></i>
                            </button>
                            <input type="number" id="qty-input-${item.id}" min="0" value="${item.qty}" aria-label="Jumlah ${escapeHtml(item.name)}"
                                oninput="setMukQty('${item.id}', this.value)"
                                class="w-8 h-full text-center text-[13px] font-bold text-slate-900 tabular-nums outline-none">
                            <button type="button" onclick="adjustMukQty('${item.id}', 1)" aria-label="Tambah"
                                class="w-7 h-full hover:bg-slate-100 text-slate-700 flex items-center justify-center transition-colors">
                                <i class="fa-solid fa-plus text-[10px]"></i>
                            </button>
                        </div>
                        <button type="button" onclick="adjustMukQty('${item.id}', 5)" title="Tambah +5"
                            class="h-9 px-2 rounded-lg border border-slate-300 bg-slate-50 hover:bg-navy-600 hover:text-white hover:border-navy-600 text-slate-700 font-bold text-[12px] tabular-nums transition-colors">
                            +5
                        </button>
                    </div>
                ` : `
                    <button type="button" onclick="adjustMukQty('${item.id}', 1)"
                        class="flex-1 h-9 px-2.5 rounded-lg bg-navy-600 hover:bg-navy-700 text-white font-semibold text-[12px] sm:text-[13px] transition-colors whitespace-nowrap">
                        Pesan Sekarang
                    </button>
                `}
            </div>
        </div>
    `;
}

function renderMukRows() {
    const container = document.getElementById('muk-items-container');
    if (!container) return;
    container.innerHTML = '';

    const searchQuery = (document.getElementById('muk-search-input')?.value || '').trim().toLowerCase();
    const sortBy = document.getElementById('muk-sort-select')?.value || 'POPULAR';

    let visibleItems = mukItems.filter(item => {
        if (activeSectorFilter !== 'ALL' && activeSectorFilter !== 'CUSTOM' && item.sector !== activeSectorFilter) {
            return false;
        }
        if (searchQuery && !item.name.toLowerCase().includes(searchQuery) && !item.waName.toLowerCase().includes(searchQuery) && !item.badge.toLowerCase().includes(searchQuery)) {
            return false;
        }
        return true;
    });

    if (sortBy === 'NAME_ASC') {
        visibleItems = [...visibleItems].sort((a, b) => a.name.localeCompare(b.name, 'id'));
    } else if (sortBy === 'SELECTED') {
        visibleItems = [...visibleItems].sort((a, b) => b.qty - a.qty);
    }

    if (visibleItems.length === 0) {
        container.innerHTML = `<div class="col-span-full p-8 text-center text-[13px] text-slate-500 bg-white rounded-2xl border border-dashed border-slate-300">Dokumen MUK tidak ditemukan. Gunakan bagian <strong>Sektor Lain (Custom)</strong> di bawah untuk menambahkan skema baru.</div>`;
        updateSummaryTotals();
        return;
    }

    const fragment = document.createDocumentFragment();
    visibleItems.forEach(item => {
        const isSelected = item.qty > 0;
        const card = document.createElement('article');
        card.id = `muk-card-${item.id}`;
        card.className = `catalog-card rounded-2xl border overflow-hidden flex flex-col transition-shadow ${
            isSelected
                ? 'border-navy-600 ring-2 ring-navy-600/20 shadow-md'
                : 'border-slate-200/90 hover:shadow-md'
        }`;
        card.innerHTML = buildCatalogCardInnerHtml(item);
        fragment.appendChild(card);
    });
    container.appendChild(fragment);

    updateSummaryTotals();
}

function openDetailModal(id) {
    const item = mukItems.find(m => m.id === id);
    if (!item) return;

    const sectorLabels = {
        DOMESTIK: 'Pekerja Domestik (BNSP)',
        SAWIT: 'Perkebunan Kelapa Sawit',
        UMUM: 'Administrasi & Dokumen Resmi LSP'
    };

    document.getElementById('detail-modal-cover').innerHTML = buildBookCoverHtml(item);
    document.getElementById('detail-modal-title').textContent = item.name;
    document.getElementById('detail-modal-desc').textContent = item.desc;
    document.getElementById('detail-modal-sector').textContent = sectorLabels[item.sector] || item.badge;

    const orderBtn = document.getElementById('detail-modal-order-btn');
    orderBtn.onclick = () => {
        adjustMukQty(item.id, 1);
        closeDetailModal();
        showToast(`${item.name} ditambahkan ke keranjang.`, 'success');
    };

    document.getElementById('detail-muk-modal')?.classList.remove('hidden');
}

function closeDetailModal() {
    document.getElementById('detail-muk-modal')?.classList.add('hidden');
}

function adjustMukQty(id, delta) {
    const item = mukItems.find(m => m.id === id);
    if (!item) return;
    const prevQty = parseInt(item.qty, 10) || 0;
    item.qty = Math.max(0, prevQty + delta);

    const card = document.getElementById(`muk-card-${id}`);
    if (card) {
        if ((prevQty === 0 && item.qty > 0) || (prevQty > 0 && item.qty === 0)) {
            card.innerHTML = buildCatalogCardInnerHtml(item);
        } else {
            const inputEl = document.getElementById(`qty-input-${id}`);
            if (inputEl) inputEl.value = item.qty;
        }
    }

    updateMukCardHighlight(id, item.qty > 0);
    updateSummaryTotals();
    updatePreview();
}

function setMukQty(id, value) {
    const item = mukItems.find(m => m.id === id);
    if (!item) return;
    const parsed = parseInt(value, 10);
    item.qty = isNaN(parsed) || parsed < 0 ? 0 : parsed;
    if (item.qty === 0) {
        const card = document.getElementById(`muk-card-${id}`);
        if (card) card.innerHTML = buildCatalogCardInnerHtml(item);
    }
    updateMukCardHighlight(id, item.qty > 0);
    updateSummaryTotals();
    updatePreview();
}

function updateMukCardHighlight(id, isSelected) {
    const card = document.getElementById(`muk-card-${id}`);
    if (!card) return;
    card.className = `catalog-card rounded-2xl border overflow-hidden flex flex-col transition-shadow ${
        isSelected
            ? 'border-navy-600 ring-2 ring-navy-600/20 shadow-md'
            : 'border-slate-200/90 hover:shadow-md'
    }`;
}

function renderCustomMukRows() {
    const container = document.getElementById('custom-muk-container');
    if (!container) return;
    container.innerHTML = '';

    const fragment = document.createDocumentFragment();
    customMukItems.forEach((item) => {
        const isActive = item.name.trim() !== '' && item.qty > 0;
        const row = document.createElement('div');
        row.id = `custom-card-${item.id}`;
        row.className = `p-3 rounded-xl border transition-colors flex flex-col sm:flex-row sm:items-center gap-2.5 ${
            isActive ? 'bg-emerald-50/50 border-emerald-400' : 'bg-slate-50/70 border-slate-200'
        }`;

        row.innerHTML = `
            <div class="flex-1 min-w-0">
                <input type="text" value="${escapeHtml(item.name)}"
                    placeholder="Contoh: MUK Pemanen Kelapa Sawit / Mandor Panen"
                    oninput="updateCustomMukField('${item.id}', 'name', this.value)"
                    class="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-[13px] sm:text-sm text-slate-900 focus:border-navy-600 outline-none">
            </div>
            <div class="flex items-center justify-between sm:justify-end gap-1.5 shrink-0">
                <span class="text-[13px] font-medium text-slate-500 sm:hidden">Jumlah:</span>
                <div class="flex items-center gap-1.5">
                    <button type="button" onclick="adjustCustomMukQty('${item.id}', -1)"
                        class="w-8 h-8 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 flex items-center justify-center">
                        <i class="fa-solid fa-minus text-xs"></i>
                    </button>
                    <input type="number" id="custom-qty-${item.id}" min="0" value="${item.qty}"
                        oninput="updateCustomMukField('${item.id}', 'qty', this.value)"
                        class="w-12 h-8 text-center bg-white border border-slate-300 rounded-lg text-[13px] font-bold text-slate-900 tabular-nums outline-none">
                    <button type="button" onclick="adjustCustomMukQty('${item.id}', 1)"
                        class="w-8 h-8 rounded-lg bg-navy-600 hover:bg-navy-700 text-white flex items-center justify-center">
                        <i class="fa-solid fa-plus text-xs"></i>
                    </button>
                    ${customMukItems.length > 1 ? `
                    <button type="button" onclick="removeCustomMukRow('${item.id}')" title="Hapus Baris"
                        class="w-8 h-8 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 flex items-center justify-center ml-1">
                        <i class="fa-solid fa-trash-can text-xs"></i>
                    </button>` : ''}
                </div>
            </div>
        `;
        fragment.appendChild(row);
    });
    container.appendChild(fragment);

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
        isActive ? 'bg-emerald-50/50 border-emerald-400' : 'bg-slate-50/70 border-slate-200'
    }`;
}

function resetQuantities() {
    mukItems.forEach(item => { item.qty = 0; });
    customMukItems = [{ id: 'custom-1', sector: 'Sektor Lain', name: '', qty: 0 }];
    renderMukRows();
    renderCustomMukRows();
    updatePreview();
    showToast('Keranjang pesanan telah dikosongkan.', 'info');
}

function updateSummaryTotals() {
    let totalJenis = 0;
    let totalEks = 0;
    const cartRows = [];

    mukItems.forEach(item => {
        if (item.qty > 0) {
            totalJenis++;
            totalEks += item.qty;
            cartRows.push(`
                <div class="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-2">
                    <div class="min-w-0">
                        <div class="text-[13px] font-semibold text-slate-900 truncate">${escapeHtml(item.name)}</div>
                        <div class="text-[11px] text-slate-500">Dokumen PDF / Cetak</div>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0 tabular-nums">
                        <button type="button" onclick="adjustMukQty('${item.id}', -1)" class="w-6 h-6 rounded border border-slate-200 hover:bg-slate-100 text-slate-600 flex items-center justify-center text-xs">-</button>
                        <span class="w-6 text-center text-[13px] font-bold text-slate-900">${item.qty}</span>
                        <button type="button" onclick="adjustMukQty('${item.id}', 1)" class="w-6 h-6 rounded border border-slate-200 hover:bg-slate-100 text-slate-600 flex items-center justify-center text-xs">+</button>
                    </div>
                </div>
            `);
        }
    });

    customMukItems.forEach(c => {
        if (c.name.trim() !== '' && c.qty > 0) {
            totalJenis++;
            totalEks += c.qty;
            cartRows.push(`
                <div class="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-2">
                    <div class="min-w-0">
                        <div class="text-[13px] font-semibold text-slate-900 truncate">${escapeHtml(c.name.trim())}</div>
                        <div class="text-[11px] text-emerald-700">${escapeHtml(c.sector)}</div>
                    </div>
                    <span class="text-[13px] font-bold text-slate-900 shrink-0 tabular-nums">${c.qty} eks</span>
                </div>
            `);
        }
    });

    const cartListEl = document.getElementById('selected-cart-list');
    if (cartListEl) {
        cartListEl.innerHTML = cartRows.length > 0
            ? cartRows.join('')
            : `<p class="text-[13px] text-slate-400 text-center py-4">Keranjang masih kosong. Klik <strong>Pesan Sekarang</strong> pada katalog.</p>`;
    }

    const jenisEl = document.getElementById('total-jenis');
    const eksEl = document.getElementById('total-eksemplar');
    const mobJenisEl = document.getElementById('mobile-total-jenis');
    const mobEksEl = document.getElementById('mobile-total-eksemplar');
    if (jenisEl) jenisEl.textContent = totalJenis;
    if (eksEl) eksEl.textContent = totalEks;
    if (mobJenisEl) mobJenisEl.textContent = totalJenis;
    if (mobEksEl) mobEksEl.textContent = totalEks;
}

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
    updatePreview();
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
            itemLines.push(`${no++}. ${prefix}${item.waName || item.name} — ${item.qty} eks`);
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
        itemLines.push('(Belum ada item MUK yang dipilih)');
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
    text += `_Dikirim melalui Portal Permohonan Stok MUK LSP_`;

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
        showToast('Mohon lengkapi bagian yang ditandai merah terlebih dahulu.', 'error');
        return;
    }

    const message = buildWhatsAppMessage();
    const waUrl = `https://wa.me/${LOCKED_ADMIN_WA}?text=${encodeURIComponent(message)}`;
    const localDateISO = getTodayLocalISO();

    // Kontrak payload identik ke Google Apps Script Web App
    if (LOCKED_GOOGLE_SHEET_WEBAPP_URL && LOCKED_GOOGLE_SHEET_WEBAPP_URL.startsWith('http')) {
        const itemsMap = {};
        const sawitCustomList = [];
        mukItems.forEach(item => {
            if (item.qty > 0) {
                if (item.sector === 'SAWIT') {
                    sawitCustomList.push({ sector: 'Sektor Kelapa Sawit', name: item.waName || item.name, qty: item.qty });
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
    } else {
        showToast('Membuka WhatsApp Admin...', 'info');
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
    setSectorFilter('ALL');
    renderCustomMukRows();
    toggleAlamatPengiriman();
    updatePreview();
    showToast('Formulir berhasil direset.', 'info');
}

function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}