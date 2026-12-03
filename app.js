<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Sistem Laporan Mingguan Kebersihan & Pemeliharaan Sarpras — CS-INKES</title>
  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Lucide Icons -->
  <script src="https://unpkg.com/lucide@latest"></script>
  <!-- jsPDF & AutoTable untuk Ekspor PDF -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js"></script>
  <!-- ExcelJS & FileSaver untuk Ekspor Excel dengan Logo, Gambar & Hyperlink -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/FileSaver.js/2.0.5/FileSaver.min.js"></script>
  <!-- JSZip untuk Ekstrak File .zip Otomatis di Browser -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>
  <!-- docx.js untuk Ekspor Microsoft Word (.docx) Resmi dengan Logo, Tabel & Hyperlink Aktif -->
  <script src="https://unpkg.com/docx@8.5.0/build/index.umd.js"></script>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
    :root {
      --cs-navy: #0F294A;
      --cs-navy-dark: #08182E;
      --cs-maroon: #7A1420;
      --cs-maroon-dark: #580D16;
      --cs-gold: #D49B1A;
      --cs-gold-soft: #FDF8EA;
      --cs-bg: #F3F5F8;
      --cs-border: #CBD5E1;
    }
    body {
      font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif;
      background-color: var(--cs-bg);
      color: #0F294A;
    }
    .topbar-formal {
      background: linear-gradient(125deg, var(--cs-navy-dark) 0%, var(--cs-navy) 68%, var(--cs-maroon-dark) 100%);
      border-bottom: 3px solid var(--cs-gold);
    }
    .sample-preview {
      object-fit: cover;
      border-radius: 0.375rem;
    }
    @keyframes slideDownBanner {
      from {
        opacity: 0;
        transform: translate(-50%, -18px);
      }
      to {
        opacity: 1;
        transform: translate(-50%, 0);
      }
    }
    .toast-top-banner {
      animation: slideDownBanner 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
  </style>
</head>
<body class="pb-16 antialiased">

  <!-- Notifikasi Pop-Up Atas Layar (Top Floating Banner) -->
  <div id="csToast" role="status" aria-live="polite" class="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-lg rounded-xl px-4 py-3.5 shadow-2xl border-2 hidden toast-top-banner backdrop-blur-md">
    <div class="flex items-start gap-3">
      <div id="csToastIconWrap" class="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 bg-emerald-500/20 text-emerald-300">
        <i id="csToastIcon" data-lucide="check-circle-2" class="w-5 h-5"></i>
      </div>
      <div class="flex-1 min-w-0">
        <div class="flex items-center justify-between gap-2">
          <span id="csToastTitle" class="text-xs sm:text-sm font-bold tracking-wide text-white">Notifikasi Sistem</span>
          <button type="button" onclick="hideToast()" aria-label="Tutup notifikasi" class="text-white/75 hover:text-white text-base font-bold leading-none px-1">&times;</button>
        </div>
        <p id="csToastMsg" class="text-xs text-slate-100 mt-0.5 leading-relaxed"></p>
      </div>
    </div>
  </div>

  <!-- Header Utama Formal & Institusional -->
  <header class="topbar-formal text-white shadow-md sticky top-0 z-30">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5">
      <div class="flex items-center gap-3.5">
        <div id="headerLogoContainer" class="w-14 h-14 bg-white rounded-lg p-1.5 border-2 border-[#D49B1A] shadow-sm flex items-center justify-center shrink-0 overflow-hidden">
          <img id="repoLogoImg" src="./Picsart_26-11-02_07-27-49-998.png" alt="Logo CS In-House" class="w-full h-full object-contain" />
          <svg id="defaultInkesSvg" viewBox="0 0 220 220" width="46" height="46" xmlns="http://www.w3.org/2000/svg" class="hidden">
            <defs>
              <clipPath id="emblemClip">
                <path d="M110 12 C122 24, 134 26, 146 20 C150 38, 162 48, 182 48 C178 66, 186 80, 204 88 C192 104, 194 120, 206 134 C190 144, 184 158, 188 176 C170 176, 156 184, 148 202 C132 192, 116 192, 110 206 C104 192, 88 192, 72 202 C64 184, 50 176, 32 176 C36 158, 30 144, 14 134 C26 120, 28 104, 16 88 C34 80, 42 66, 38 48 C58 48, 70 38, 74 20 C86 26, 98 24, 110 12 Z" />
              </clipPath>
            </defs>
            <g clip-path="url(#emblemClip)">
              <polygon points="110,115 0,0 220,0" fill="#7A1420" />
              <polygon points="110,115 0,0 0,220 110,220" fill="#0F294A" />
              <polygon points="110,115 220,0 220,220 110,220" fill="#D49B1A" />
              <line x1="110" y1="115" x2="110" y2="8" stroke="#FFFFFF" stroke-width="5" />
              <line x1="110" y1="115" x2="18" y2="172" stroke="#FFFFFF" stroke-width="5" />
              <line x1="110" y1="115" x2="202" y2="172" stroke="#FFFFFF" stroke-width="5" />
              <path d="M101 50 L118 50 L118 57 L101 57 Z" fill="#FFFFFF" />
              <path d="M105 50 L105 43 C105 40, 108 38, 113 38 L124 38 L124 44 L115 44 L115 50 Z" fill="#FFFFFF" />
              <path d="M126 39 L136 33 M127 42 L138 40 M126 45 L136 48" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" />
              <path d="M101 59 L118 59 L126 82 C128 88, 125 95, 118 96 L101 96 C94 95, 91 88, 93 82 Z" fill="#FFFFFF" />
              <path d="M55 112 L74 152 L68 155 L49 115 Z" fill="#FFFFFF" />
              <path d="M62 153 L86 144 L98 172 C92 174, 87 172, 84 166 L80 175 C75 175, 72 172, 71 167 L66 177 C61 176, 59 172, 60 166 Z" fill="#FFFFFF" />
              <g transform="translate(148, 138) rotate(-32)">
                <rect x="-24" y="-12" width="48" height="6" rx="2" fill="#FFFFFF" />
                <rect x="-18" y="-6" width="36" height="4" rx="1" fill="#FFFFFF" />
                <rect x="-3" y="-2" width="6" height="28" rx="2" fill="#FFFFFF" />
              </g>
              <circle cx="110" cy="112" r="66" fill="none" stroke="#FFFFFF" stroke-width="5.5" />
            </g>
          </svg>
        </div>
        <div>
          <h1 class="text-base sm:text-lg font-extrabold tracking-tight leading-snug">Sistem Pelaporan Mingguan Kebersihan (CS-INKES)</h1>
          <p class="text-[11px] text-slate-300">Rekap Mingguan (MINGGU-1 s.d. MINGGU-4) &bull; Klasifikasi Visual Area &bull; Arsip Google Drive &bull; Word, Excel &amp; PDF</p>
        </div>
      </div>

      <!-- Grup Tombol Ekspor Resmi (Dinamis sesuai Tab Aktif) -->
      <div id="headerActionsLaporan" class="flex flex-wrap items-center gap-2">
        <button type="button" onclick="exportToWord()" class="bg-[#1D4ED8] hover:bg-[#1E40AF] border border-white/25 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-sm flex items-center gap-1.5 transition">
          <i data-lucide="file-type-2" class="w-4 h-4"></i> Download Word (.docx)
        </button>
        <button type="button" onclick="exportToExcel()" class="bg-[#0F766E] hover:bg-[#115E59] border border-white/25 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-sm flex items-center gap-1.5 transition">
          <i data-lucide="file-spreadsheet" class="w-4 h-4"></i> Download Excel (.xlsx)
        </button>
        <button type="button" onclick="exportToPDF()" class="bg-[#7A1420] hover:bg-[#580D16] border border-[#D49B1A]/70 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-sm flex items-center gap-1.5 transition">
          <i data-lucide="file-text" class="w-4 h-4"></i> Download PDF
        </button>
      </div>

      <div id="headerActionsLogistik" class="hidden flex flex-wrap items-center gap-2">
        <button type="button" onclick="exportLogistikToWord()" class="bg-[#1D4ED8] hover:bg-[#1E40AF] border border-white/25 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-sm flex items-center gap-1.5 transition">
          <i data-lucide="file-type-2" class="w-4 h-4"></i> Download Surat Word (.docx)
        </button>
        <button type="button" onclick="exportLogistikToPDF()" class="bg-[#7A1420] hover:bg-[#580D16] border border-[#D49B1A]/70 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-sm flex items-center gap-1.5 transition">
          <i data-lucide="file-text" class="w-4 h-4"></i> Download Surat PDF
        </button>
      </div>
    </div>

    <!-- Navigasi Tab Utama -->
    <div class="bg-[#08182E]/90 border-t border-white/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-2 overflow-x-auto">
        <button type="button" id="tabBtnLaporan" onclick="switchMainTab('laporan')" class="py-2.5 px-4 text-xs sm:text-sm font-bold border-b-2 border-[#D49B1A] text-[#F5C84C] flex items-center gap-2 whitespace-nowrap transition">
          <i data-lucide="clipboard-check" class="w-4 h-4"></i> 1. Laporan Mingguan Kebersihan
        </button>
        <button type="button" id="tabBtnLogistik" onclick="switchMainTab('logistik')" class="py-2.5 px-4 text-xs sm:text-sm font-semibold border-b-2 border-transparent text-slate-300 hover:text-white flex items-center gap-2 whitespace-nowrap transition">
          <i data-lucide="package-plus" class="w-4 h-4"></i> 2. Surat Pengajuan Logistik &amp; Alat Kebersihan
        </button>
      </div>
    </div>
  </header>

  <main class="max-w-7xl mx-auto px-4 sm:px-6 mt-6">

    <!-- TAB PANEL 1: LAPORAN BULANAN KEBERSIHAN -->
    <div id="tabPanelLaporan" class="space-y-6">

    <!-- Bagian 1: Identitas Administrasi Laporan & Konfigurasi Google Drive -->
    <section class="bg-white rounded-xl shadow-xs border border-slate-300 overflow-hidden">
      <div class="bg-slate-50 border-b border-slate-200 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <h2 class="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#0F294A] flex items-center gap-2">
          <span class="w-5 h-5 rounded bg-[#0F294A] text-white text-[11px] flex items-center justify-center font-bold">1</span>
          Identitas Dokumen &amp; Integrasi Penyimpanan Google Drive
        </h2>
        <span id="repoLogoStatus" class="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-white border border-slate-300 text-[#0F294A]">
          Logo Kop: Memeriksa ./inkes.png...
        </span>
      </div>

      <div class="p-5 space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label class="block text-xs font-bold text-[#0F294A] mb-1">Minggu Ke- (Periode Mingguan)</label>
            <select id="reportWeekSelect" onchange="onReportWeekChange()" class="w-full text-xs sm:text-sm font-semibold text-[#0F294A] bg-white border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0F294A] focus:border-[#0F294A] focus:outline-none">
              <option value="MINGGU-1">Minggu ke-1 (MINGGU-1)</option>
              <option value="MINGGU-2">Minggu ke-2 (MINGGU-2)</option>
              <option value="MINGGU-3">Minggu ke-3 (MINGGU-3)</option>
              <option value="MINGGU-4">Minggu ke-4 (MINGGU-4)</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-[#0F294A] mb-1">Bulan / Tahun &amp; Rentang Minggu</label>
            <input type="text" id="reportPeriod" value="Desember 2026" class="w-full text-xs sm:text-sm font-semibold text-[#0F294A] border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0F294A] focus:border-[#0F294A] focus:outline-none" />
          </div>
          <div>
            <label class="block text-xs font-bold text-[#0F294A] mb-1">Penyusun (CS-INKES)</label>
            <input type="text" id="reportAuthor" value="Khusnul Adim" class="w-full text-xs sm:text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0F294A] focus:border-[#0F294A] focus:outline-none" />
          </div>
          <div>
            <label class="block text-xs font-bold text-[#0F294A] mb-1">Mengetahui / Pimpinan Unit</label>
            <input type="text" id="reportLeader" placeholder="Nama Pimpinan / Kepala Bagian" class="w-full text-xs sm:text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0F294A] focus:border-[#0F294A] focus:outline-none" />
          </div>
        </div>

        <!-- Panel Konfigurasi Auto-Upload ke Google Drive -->
        <div class="bg-slate-50/90 border border-slate-300 rounded-lg p-4 space-y-3">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200">
            <div class="text-xs font-bold text-[#0F294A] flex items-center gap-1.5">
              <i data-lucide="cloud-upload" class="w-4 h-4 text-[#7A1420]"></i> Pengaturan Sinkronisasi Otomatis ke Folder Area Google Drive
            </div>
            <label class="inline-flex items-center gap-2 text-xs font-semibold text-[#0F294A] cursor-pointer">
              <input type="checkbox" id="autoUploadToggle" checked class="w-4 h-4 accent-[#7A1420] rounded" onchange="saveDriveConfig()" />
              Aktifkan Unggah Otomatis saat Filter Foto
            </label>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-3">
            <div class="lg:col-span-7">
              <label class="block text-[11px] font-semibold text-slate-700 mb-1">Endpoint Web App Google Apps Script</label>
              <input type="url" id="gasWebhookUrl" value="" placeholder="https://script.google.com/macros/s/.../exec" onchange="saveDriveConfig()" class="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 font-mono text-slate-700 focus:ring-2 focus:ring-[#0F294A] focus:outline-none" />
            </div>
            <div class="lg:col-span-5">
              <label class="block text-[11px] font-semibold text-slate-700 mb-1">Tautan Folder Induk Dokumentasi Google Drive</label>
              <input type="url" id="rootDriveFolderInput" placeholder="https://drive.google.com/drive/folders/..." onchange="saveDriveConfig()" class="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 text-blue-700 focus:ring-2 focus:ring-[#0F294A] focus:outline-none" />
            </div>
          </div>

          <!-- Kontrol Sinkronisasi Tanggal, Minggu (1-4) & Hari / Event -->
          <div class="bg-white border border-slate-300 rounded-lg p-3.5 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-bold text-[#0F294A] flex items-center gap-1.5">
                <i data-lucide="calendar-days" class="w-4 h-4 text-[#7A1420]"></i> Sinkronisasi Tanggal, Minggu (1–4) &amp; Hari / Event
              </span>
              <button type="button" onclick="syncScheduleFromDateInput(true)" class="bg-slate-100 hover:bg-slate-200 text-[#0F294A] border border-slate-300 text-[11px] font-semibold px-2.5 py-1 rounded-md transition">
                Ikuti Tanggal Otomatis
              </button>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label for="uploadTargetDate" class="block text-[11px] font-semibold text-slate-700 mb-1">Tanggal Dokumentasi (Manual / Kalender)</label>
                <input type="date" id="uploadTargetDate" onchange="syncScheduleFromDateInput(true)" class="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 text-[#0F294A] font-semibold focus:ring-2 focus:ring-[#0F294A] focus:outline-none" />
              </div>
              <div>
                <label for="uploadWeekFolder" class="block text-[11px] font-semibold text-slate-700 mb-1">Subfolder 1 (Minggu 1–4)</label>
                <select id="uploadWeekFolder" onchange="onManualFolderDropdownChange()" class="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 text-[#0F294A] font-semibold focus:ring-2 focus:ring-[#0F294A] focus:outline-none">
                  <option value="MINGGU-1">MINGGU-1</option>
                  <option value="MINGGU-2">MINGGU-2</option>
                  <option value="MINGGU-3">MINGGU-3</option>
                  <option value="MINGGU-4">MINGGU-4</option>
                </select>
              </div>
              <div>
                <label for="uploadDayFolder" class="block text-[11px] font-semibold text-slate-700 mb-1">Subfolder 2 (Hari / Event)</label>
                <select id="uploadDayFolder" onchange="onManualFolderDropdownChange()" class="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 text-[#0F294A] font-semibold focus:ring-2 focus:ring-[#0F294A] focus:outline-none">
                  <option value="SENIN">SENIN</option>
                  <option value="SELASA">SELASA</option>
                  <option value="RABU">RABU</option>
                  <option value="KAMIS">KAMIS</option>
                  <option value="JUMAT">JUMAT</option>
                  <option value="SABTU">SABTU</option>
                  <option value="MINGGU">MINGGU</option>
                  <option value="EVENT">EVENT</option>
                </select>
              </div>
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
            <span class="text-[11px] text-slate-600">
              Arsip Google Drive tersusun otomatis (<code id="previewSyncDateLabel">Hari, Tanggal</code>): <code>Folder Induk</code> &rarr; <code id="previewWeekFolder">MINGGU-1</code> &rarr; <code id="previewDayFolder">SENIN</code>.
            </span>
            <div class="flex items-center gap-2">
              <button type="button" onclick="applyRootLinkToEmpty()" class="bg-[#0F294A] hover:bg-[#08182E] text-white text-[11px] font-semibold px-3 py-1.5 rounded-md transition">
                Terapkan ke Kolom Area Kosong
              </button>
              <button type="button" onclick="openRootDrive()" class="bg-white hover:bg-slate-100 text-[#0F294A] border border-slate-300 text-[11px] font-semibold px-3 py-1.5 rounded-md transition">
                Buka Folder Induk
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Bagian 2: Unggah & Klasifikasi Visual Otomatis -->
    <section class="bg-white rounded-xl shadow-xs border border-slate-300 overflow-hidden">
      <div class="bg-slate-50 border-b border-slate-200 px-5 py-3.5">
        <h2 class="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#0F294A] flex items-center gap-2">
          <span class="w-5 h-5 rounded bg-[#7A1420] text-white text-[11px] flex items-center justify-center font-bold">2</span>
          Unggah Dokumentasi Lapangan &amp; Klasifikasi Area Otomatis
        </h2>
      </div>

      <div class="p-5">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p class="text-xs text-slate-600 leading-relaxed max-w-3xl">
            Pilih beberapa foto dokumentasi kebersihan sekaligus dari galeri perangkat atau berkas <code>.zip</code>. Sistem memasang <strong>1 foto sampel per area</strong> pada rekap mingguan, dan seluruh foto otomatis dikirim ke Google Drive pada jalur <strong>Folder Induk &rarr; MINGGU-1..MINGGU-4 &rarr; SENIN..MINGGU / EVENT</strong>.
          </p>
          <div class="flex flex-wrap items-center gap-2.5 shrink-0">
            <input type="file" id="batchUploadInput" accept="image/*" multiple class="hidden" onchange="handleBatchUpload(event)" />
            <button type="button" onclick="document.getElementById('batchUploadInput').click()" class="bg-[#7A1420] hover:bg-[#580D16] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-lg shadow-xs flex items-center gap-2 transition">
              <i data-lucide="upload-cloud" class="w-4 h-4"></i> Pilih Foto dari Galeri
            </button>

            <input type="file" id="zipUploadInput" accept=".zip,application/zip,application/x-zip-compressed" class="hidden" onchange="handleZipUpload(event)" />
            <button type="button" onclick="document.getElementById('zipUploadInput').click()" class="bg-[#0F294A] hover:bg-[#08182E] border border-[#D49B1A]/70 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-lg shadow-xs flex items-center gap-2 transition">
              <i data-lucide="folder-archive" class="w-4 h-4 text-[#F5C84C]"></i> Upload &amp; Ekstrak File .ZIP
            </button>
          </div>
        </div>

        <!-- Progress Bar & Log Pemrosesan -->
        <div id="progressWrapper" class="hidden mt-4 p-4 bg-slate-50 border border-slate-300 border-l-4 border-l-[#0F294A] rounded-lg">
          <div class="flex justify-between text-xs font-bold text-[#0F294A] mb-1.5">
            <span id="progressTitle">Memproses dokumentasi...</span>
            <span id="progressPct">0%</span>
          </div>
          <div class="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div id="progressFill" class="h-full bg-gradient-to-r from-[#0F294A] to-[#7A1420] transition-all duration-200" style="width: 0%"></div>
          </div>
          <div id="detectionLog" class="mt-3 text-[11px] font-mono text-slate-700 max-h-40 overflow-y-auto space-y-1"></div>
        </div>
      </div>
    </section>

    <!-- Bagian 3: Rekapitulasi Area Kebersihan & Sampel Foto -->
    <section class="space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white rounded-xl border border-slate-300 px-5 py-3.5 shadow-xs">
        <h2 class="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#0F294A] flex items-center gap-2">
          <span class="w-5 h-5 rounded bg-[#0F294A] text-white text-[11px] flex items-center justify-center font-bold">3</span>
          Rekapitulasi Mingguan Area Pelayanan &amp; Sampel Foto (1 Sampel / Area)
        </h2>
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" onclick="openAddModal()" class="bg-[#0F294A] hover:bg-[#08182E] text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-xs flex items-center gap-1.5 transition">
            <i data-lucide="plus-circle" class="w-4 h-4 text-[#F5C84C]"></i> Tambah Area / Kegiatan
          </button>
          <button type="button" onclick="resetToDefault()" class="bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-2 rounded-lg border border-slate-300 transition">
            Reset Standar
          </button>
        </div>
      </div>

      <div id="areaContainer" class="space-y-4"></div>
    </section>

    </div>
    <!-- END TAB PANEL 1 -->

    <!-- TAB PANEL 2: SURAT PENGAJUAN LOGISTIK & ALAT KEBERSIHAN -->
    <div id="tabPanelLogistik" class="hidden space-y-6">

      <!-- Bagian A: Metadata Surat & Pihak Tujuan -->
      <section class="bg-white rounded-xl shadow-xs border border-slate-300 overflow-hidden">
        <div class="bg-slate-50 border-b border-slate-200 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 class="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#0F294A] flex items-center gap-2">
            <span class="w-5 h-5 rounded bg-[#0F294A] text-white text-[11px] flex items-center justify-center font-bold">A</span>
            Identitas Surat &amp; Tujuan Pengajuan Logistik
          </h2>
          <span class="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-white border border-slate-300 text-[#7A1420]">
            Format Resmi A4 Portrait &bull; Header Tabel Polos Putih
          </span>
        </div>

        <div class="p-5 space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label class="block text-xs font-bold text-[#0F294A] mb-1">Tempat &amp; Tanggal Surat</label>
              <input type="text" id="logDateText" value="Tangerang Selatan, 29 November 2026" onchange="saveLogistikState()" oninput="renderLogistikPreview()" class="w-full text-xs sm:text-sm font-semibold text-[#0F294A] border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0F294A] focus:outline-none" />
            </div>
            <div>
              <label class="block text-xs font-bold text-[#0F294A] mb-1">Nomor Surat</label>
              <input type="text" id="logNomor" value="012/CS-INKES/LOG/XI/2026" onchange="saveLogistikState()" oninput="renderLogistikPreview()" class="w-full text-xs sm:text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0F294A] focus:outline-none" />
            </div>
            <div>
              <label class="block text-xs font-bold text-[#0F294A] mb-1">Lampiran</label>
              <input type="text" id="logLampiran" value="1 (Satu) Berkas Rincian Kebutuhan" onchange="saveLogistikState()" oninput="renderLogistikPreview()" class="w-full text-xs sm:text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0F294A] focus:outline-none" />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-bold text-[#0F294A] mb-1">Perihal Surat</label>
              <input type="text" id="logPerihal" value="Permohonan Pengadaan Logistik & Alat Kebersihan Operasional Mingguan" onchange="saveLogistikState()" oninput="renderLogistikPreview()" class="w-full text-xs sm:text-sm font-semibold text-[#0F294A] border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0F294A] focus:outline-none" />
            </div>
            <div>
              <label class="block text-xs font-bold text-[#0F294A] mb-1">Kepada Yth. (Tujuan Jabatan / Unit)</label>
              <input type="text" id="logTujuan" value="Kepala Bagian Sarana & Prasarana / Keuangan" onchange="saveLogistikState()" oninput="renderLogistikPreview()" class="w-full text-xs sm:text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0F294A] focus:outline-none" />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1 border-t border-slate-200">
            <div>
              <label class="block text-xs font-bold text-[#0F294A] mb-1">Pemohon (CS-INKES)</label>
              <input type="text" id="logPemohon" value="Khusnul Adim" onchange="saveLogistikState()" oninput="renderLogistikPreview()" class="w-full text-xs sm:text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0F294A] focus:outline-none" />
            </div>
            <div>
              <label class="block text-xs font-bold text-[#0F294A] mb-1">Diperiksa oleh (Kepala Bagian Sarpras)</label>
              <input type="text" id="logPemeriksa" placeholder="Kosongkan jika titik-titik" onchange="saveLogistikState()" oninput="renderLogistikPreview()" class="w-full text-xs sm:text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0F294A] focus:outline-none" />
            </div>
            <div>
              <label class="block text-xs font-bold text-[#0F294A] mb-1">Menyetujui (Pimpinan)</label>
              <input type="text" id="logPimpinan" placeholder="Kosongkan jika titik-titik" onchange="saveLogistikState()" oninput="renderLogistikPreview()" class="w-full text-xs sm:text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0F294A] focus:outline-none" />
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-[#0F294A] mb-1">Paragraf Pembuka Surat</label>
            <textarea id="logPembuka" rows="2" onchange="saveLogistikState()" oninput="renderLogistikPreview()" class="w-full text-xs text-slate-800 border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0F294A] focus:outline-none leading-relaxed">Sehubungan dengan pelaksanaan kegiatan operasional kebersihan, sanitasi, serta pemeliharaan fasilitas gedung (Lantai B2 s.d. Lantai 8) beserta area umum dalam dan luar di lingkungan Institut Kesehatan Widya Dharma Husada Tangerang, bersama ini kami mengajukan permohonan pengadaan logistik dan perlengkapan kebersihan untuk mendukung kelancaran tugas harian dengan rincian sebagai berikut:</textarea>
          </div>
        </div>
      </section>

      <!-- Bagian B: Daftar Rincian Barang / Logistik & Quick Preset -->
      <section class="bg-white rounded-xl shadow-xs border border-slate-300 overflow-hidden">
        <div class="bg-slate-50 border-b border-slate-200 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 class="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#0F294A] flex items-center gap-2">
            <span class="w-5 h-5 rounded bg-[#7A1420] text-white text-[11px] flex items-center justify-center font-bold">B</span>
            Rincian Barang / Alat Kebersihan yang Diajukan
          </h2>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" onclick="addLogistikRow()" class="bg-[#0F294A] hover:bg-[#08182E] text-white text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition">
              <i data-lucide="plus" class="w-3.5 h-3.5 text-[#F5C84C]"></i> Tambah Baris Barang
            </button>
            <button type="button" onclick="resetLogistikItems()" class="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold px-3 py-1.5 rounded-lg transition">
              Reset Daftar Standar
            </button>
          </div>
        </div>

        <div class="p-5 space-y-4">
          <!-- Tombol Tambah Cepat (Quick Preset) -->
          <div class="bg-slate-50 border border-slate-200 rounded-lg p-3">
            <span class="block text-[11px] font-bold text-[#0F294A] mb-2">Tambah Cepat Item Kebersihan Umum:</span>
            <div class="flex flex-wrap gap-1.5" id="quickPresetContainer"></div>
          </div>

          <!-- Tabel Input Dinamis -->
          <div class="overflow-x-auto border border-slate-300 rounded-lg">
            <table class="w-full text-xs border-collapse">
              <thead>
                <tr class="bg-white border-b-2 border-[#0F294A] text-[#0F294A]">
                  <th class="py-2.5 px-2 text-center w-10 border-r border-slate-200">No</th>
                  <th class="py-2.5 px-3 text-left min-w-[190px] border-r border-slate-200">Nama Barang / Logistik</th>
                  <th class="py-2.5 px-2 text-center w-32 border-r border-slate-200">Satuan</th>
                  <th class="py-2.5 px-2 text-center w-16 border-r border-slate-200">Jumlah</th>
                  <th class="py-2.5 px-2 text-center w-28 border-r border-slate-200">Foto (Opsional)</th>
                  <th class="py-2.5 px-3 text-left min-w-[190px] border-r border-slate-200">Keterangan / Peruntukan</th>
                  <th class="py-2.5 px-2 text-center w-14">Aksi</th>
                </tr>
              </thead>
              <tbody id="logistikItemsBody" class="divide-y divide-slate-200"></tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- Bagian C: Live Preview Surat Resmi -->
      <section class="bg-white rounded-xl shadow-xs border border-slate-300 overflow-hidden">
        <div class="bg-slate-50 border-b border-slate-200 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 class="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#0F294A] flex items-center gap-2">
            <span class="w-5 h-5 rounded bg-[#0F294A] text-white text-[11px] flex items-center justify-center font-bold">C</span>
            Pratinjau Tampilan Surat Pengajuan (Siap Unduh Word / PDF)
          </h2>
          <div class="flex items-center gap-2">
            <button type="button" onclick="exportLogistikToWord()" class="bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition">
              <i data-lucide="file-type-2" class="w-3.5 h-3.5"></i> Unduh Word (.docx)
            </button>
            <button type="button" onclick="exportLogistikToPDF()" class="bg-[#7A1420] hover:bg-[#580D16] text-white text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition">
              <i data-lucide="file-text" class="w-3.5 h-3.5"></i> Unduh PDF
            </button>
          </div>
        </div>

        <div class="p-4 sm:p-6 bg-slate-200/70 overflow-x-auto">
          <div id="logistikPaperPreview" class="max-w-[794px] mx-auto bg-white shadow-md border border-slate-300 p-6 sm:p-10 text-slate-800 text-[12px] sm:text-[13px] leading-relaxed"></div>
        </div>
      </section>

    </div>
    <!-- END TAB PANEL 2 -->

  </main>

  <!-- Modal Tambah Area / Event Baru -->
  <div id="addAreaModal" class="fixed inset-0 bg-slate-900/60 backdrop-blur-xs hidden items-center justify-center z-50 p-4">
    <div class="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 space-y-4 border-t-4 border-[#0F294A]">
      <div class="flex items-center justify-between border-b border-slate-200 pb-3">
        <h3 class="text-sm font-bold uppercase tracking-wide text-[#0F294A] flex items-center gap-2">
          <i data-lucide="calendar-plus" class="w-4 h-4 text-[#7A1420]"></i> Tambah Area / Kegiatan Khusus
        </h3>
        <button type="button" onclick="closeAddModal()" class="text-slate-400 hover:text-slate-600">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>
      <div class="space-y-3">
        <div>
          <label class="block text-xs font-semibold text-[#0F294A] mb-1">Klasifikasi Kategori</label>
          <select id="newCategoryType" class="w-full text-xs sm:text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0F294A] focus:outline-none">
            <option value="Event / Kegiatan Khusus">Event / Kegiatan Khusus</option>
            <option value="Area Tambahan">Area Tambahan</option>
            <option value="Area Umum Dalam">Area Umum Dalam</option>
            <option value="Area Umum Luar">Area Umum Luar</option>
            <option value="Ruangan Kantor">Ruangan Kantor</option>
            <option value="Ruang Khusus">Ruang Khusus</option>
            <option value="General Cleaning">General Cleaning</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-semibold text-[#0F294A] mb-1">Nama Area / Kegiatan</label>
          <input type="text" id="newAreaName" placeholder="Contoh: Wisuda / Akreditasi / Lantai 8" class="w-full text-xs sm:text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0F294A] focus:outline-none" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-[#0F294A] mb-1">Cakupan Sub-Area</label>
          <input type="text" id="newSubAreas" placeholder="Contoh: Penataan ruangan, sanitasi & pembersihan pasca-acara" class="w-full text-xs sm:text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0F294A] focus:outline-none" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-[#0F294A] mb-1">Uraian Aktivitas Kebersihan</label>
          <textarea id="newActivityDesc" rows="2" placeholder="Uraikan pelaksanaan kebersihan pada area/kegiatan ini..." class="w-full text-xs sm:text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0F294A] focus:outline-none"></textarea>
        </div>
        <div>
          <label class="block text-xs font-semibold text-[#0F294A] mb-1">Tautan Folder Google Drive Area (Opsional)</label>
          <input type="url" id="newDriveLink" placeholder="https://drive.google.com/drive/folders/..." class="w-full text-xs sm:text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0F294A] focus:outline-none" />
        </div>
      </div>
      <div class="flex justify-end gap-2 pt-3 border-t border-slate-200">
        <button type="button" onclick="closeAddModal()" class="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg">Batal</button>
        <button type="button" onclick="saveNewArea()" class="px-4 py-2 text-xs font-semibold bg-[#0F294A] hover:bg-[#08182E] text-white rounded-lg shadow-xs">Simpan Area</button>
      </div>
    </div>
  </div>

  <script>
    const DEFAULT_GAS_URL = ""; // Tempel URL Web App (/exec) baru Anda di sini atau di kolom pengaturan web
    const REPORT_TITLE_TEXT = "LAPORAN MINGGUAN KEBERSIHAN (CS-INKES)";
    const INSTITUTION_NAME = "Institut Kesehatan Widya Dharma Husada Tangerang";

    const DEFAULT_AREAS = [
      {
        id: 'area-dalam',
        category: 'Area Umum Dalam',
        subAreas: ['Toilet', 'Perpustakaan', 'Mushola', 'Koridor', 'Lobi'],
        editableTitle: false,
        activity: 'Penyapuan dan pengepelan lantai rutin, sanitasi serta pengisian ulang perlengkapan toilet, pembersihan kaca lobi/koridor, dan perawatan mushola & perpustakaan.',
        detectedTag: 'Sanitasi & Pembersihan Interior',
        sampleImage: null,
        driveLink: '',
        isCustom: false
      },
      {
        id: 'area-luar',
        category: 'Area Umum Luar',
        subAreas: ['Parkiran', 'Halaman', 'Taman', 'Teras'],
        editableTitle: false,
        activity: 'Penyapuan area parkir dan halaman kampus, pembersihan guguran daun di taman, serta penyapuan dan pengepelan area teras.',
        detectedTag: 'Sweeping Eksterior & Taman',
        sampleImage: null,
        driveLink: '',
        isCustom: false
      },
      {
        id: 'ruang-kantor',
        category: 'Ruangan Kantor',
        subAreas: ['Ruang Dosen', 'Ruang TU/Administrasi/Tendik', 'Ruang Laboratorium'],
        editableTitle: false,
        activity: 'Dusting meja kerja dosen dan staf tendik, pengosongan tempat sampah, pengepelan lantai, serta pembersihan steril meja praktikum laboratorium.',
        detectedTag: 'Dusting & Sanitasi Ruang Kerja/Lab',
        sampleImage: null,
        driveLink: '',
        isCustom: false
      },
      {
        id: 'ruang-khusus',
        category: 'Ruang Khusus',
        subAreas: ['Aula', 'Teleconference', 'CBT Center', 'OSCE Center'],
        editableTitle: false,
        activity: 'Pembersihan menyeluruh dan penataan ruangan sebelum serta sesudah kegiatan akademik, ujian CBT, ujian praktik OSCE, dan rapat teleconference.',
        detectedTag: 'Setup & Sterilisasi Ruang Ujian/Aula',
        sampleImage: null,
        driveLink: '',
        isCustom: false
      },
      {
        id: 'general-cleaning',
        category: 'General Cleaning',
        subAreas: ['General Cleaning Terjadwal'],
        editableTitle: true,
        customSubText: 'Pembersihan kaca tinggi, pembersihan sarang laba-laba plafon, pencucian keset, dan deep cleaning area prioritas.',
        activity: 'Pelaksanaan general cleaning mingguan meliputi pembersihan kaca, plafon, keset, kisi AC, dan perapian menyeluruh area prioritas.',
        detectedTag: 'Deep & General Cleaning',
        sampleImage: null,
        driveLink: '',
        isCustom: false
      }
    ];

    let areasData = JSON.parse(localStorage.getItem('cs_inkes_areas_v5')) || JSON.parse(JSON.stringify(DEFAULT_AREAS));
    const LEFT_LOGO_CANDIDATES = ['./LOGO INKES PNG.png', './inkes.png', './logo-inkes.png'];
    const RIGHT_LOGO_CANDIDATES = ['./Picsart_26-11-02_07-27-49-998.png', './logo Picsart_26-11-02_07-27-49-998.png'];

    let leftLogoPngDataUrl = null;
    let rightLogoPngDataUrl = null;
    let fallbackLogoPngDataUrl = null;

    function loadDriveConfig() {
      const LEGACY_OLD_GAS = "AKfycbwmRvHhhabxAWxybdmRtno0D3ClaSadrUY65luC5Shzrh17OHFD0yTv41OhbXUK914d";
      const cfg = JSON.parse(localStorage.getItem('cs_inkes_drive_cfg_v5') || '{}');
      const savedGas = (cfg.gasUrl && !cfg.gasUrl.includes(LEGACY_OLD_GAS)) ? cfg.gasUrl : '';
      document.getElementById('gasWebhookUrl').value = savedGas || DEFAULT_GAS_URL;
      if (cfg.rootFolder) document.getElementById('rootDriveFolderInput').value = cfg.rootFolder;
      if (typeof cfg.autoUpload === 'boolean') document.getElementById('autoUploadToggle').checked = cfg.autoUpload;
    }

    function saveDriveConfig() {
      const cfg = {
        gasUrl: document.getElementById('gasWebhookUrl').value.trim() || DEFAULT_GAS_URL,
        rootFolder: document.getElementById('rootDriveFolderInput').value.trim(),
        autoUpload: document.getElementById('autoUploadToggle').checked
      };
      localStorage.setItem('cs_inkes_drive_cfg_v5', JSON.stringify(cfg));
    }

    // ========================================================================
    // NOTIFIKASI POP-UP ATAS LAYAR (SUCCESS / WARNING / ERROR)
    // ========================================================================
    let toastTimer = null;
    function showToast(title, msg, type = 'success') {
      const el = document.getElementById('csToast');
      const titleEl = document.getElementById('csToastTitle');
      const msgEl = document.getElementById('csToastMsg');
      const iconWrap = document.getElementById('csToastIconWrap');
      const iconEl = document.getElementById('csToastIcon');

      el.classList.remove(
        'bg-[#08182E]', 'border-[#D49B1A]',
        'bg-[#450A0A]', 'border-red-400',
        'bg-[#451A03]', 'border-amber-400'
      );
      iconWrap.classList.remove(
        'bg-emerald-500/20', 'text-emerald-300',
        'bg-red-500/25', 'text-red-300',
        'bg-amber-500/25', 'text-amber-300'
      );

      if (type === 'error') {
        el.classList.add('bg-[#450A0A]', 'border-red-400');
        iconWrap.classList.add('bg-red-500/25', 'text-red-300');
        iconEl.setAttribute('data-lucide', 'alert-octagon');
        titleEl.className = 'text-xs sm:text-sm font-bold tracking-wide text-red-200';
      } else if (type === 'warning') {
        el.classList.add('bg-[#451A03]', 'border-amber-400');
        iconWrap.classList.add('bg-amber-500/25', 'text-amber-300');
        iconEl.setAttribute('data-lucide', 'alert-triangle');
        titleEl.className = 'text-xs sm:text-sm font-bold tracking-wide text-amber-200';
      } else {
        el.classList.add('bg-[#08182E]', 'border-[#D49B1A]');
        iconWrap.classList.add('bg-emerald-500/20', 'text-emerald-300');
        iconEl.setAttribute('data-lucide', 'check-circle-2');
        titleEl.className = 'text-xs sm:text-sm font-bold tracking-wide text-[#F5C84C]';
      }

      titleEl.textContent = title;
      msgEl.textContent = msg;

      el.classList.remove('hidden');
      el.classList.remove('toast-top-banner');
      void el.offsetWidth;
      el.classList.add('toast-top-banner');
      lucide.createIcons();

      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.add('hidden'), type === 'error' ? 6500 : 4800);
    }

    function hideToast() {
      document.getElementById('csToast').classList.add('hidden');
    }

    window.addEventListener('offline', () => {
      showToast('Koneksi Internet Terputus', 'Perangkat sedang offline. Unggah otomatis ke Google Drive ditunda hingga koneksi kembali.', 'error');
    });
    window.addEventListener('online', () => {
      showToast('Koneksi Kembali Terhubung', 'Perangkat kembali online dan siap mengunggah dokumentasi.', 'success');
    });

    function persistData() {
      try {
        localStorage.setItem('cs_inkes_areas_v5', JSON.stringify(areasData));
      } catch (e) {
        console.warn('Kapasitas localStorage penuh, data tetap aktif pada sesi berjalan.');
      }
    }

    function getScaledDimensions(ratio, maxW, maxH) {
      const safeRatio = (ratio && isFinite(ratio) && ratio > 0) ? ratio : 1;
      let w = maxW;
      let h = w / safeRatio;
      if (h > maxH) {
        h = maxH;
        w = h * safeRatio;
      }
      return { width: Math.round(w * 10) / 10, height: Math.round(h * 10) / 10 };
    }

    async function loadLogoFromCandidates(candidates, maxSize = 320) {
      for (const rawPath of candidates) {
        try {
          const encodedPath = encodeURI(rawPath);
          const resp = await fetch(encodedPath, { cache: 'no-store' });
          if (!resp.ok) throw new Error('File tidak ditemukan');
          const blob = await resp.blob();
          const dataUrl = await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.readAsDataURL(blob);
          });

          const img = new Image();
          img.crossOrigin = 'anonymous';
          await new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = reject;
            img.src = dataUrl;
          });

          const natW = img.naturalWidth || img.width || maxSize;
          const natH = img.naturalHeight || img.height || maxSize;
          const aspect = natW / natH;
          const dims = getScaledDimensions(aspect, maxSize, maxSize);

          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(dims.width));
          canvas.height = Math.max(1, Math.round(dims.height));
          const ctx = canvas.getContext('2d');
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          return {
            dataUrl: canvas.toDataURL('image/png'),
            path: rawPath,
            aspect: aspect
          };
        } catch (_) {}
      }
      return null;
    }

    let leftLogoAspect = 1;
    let rightLogoAspect = 1;

    // Ambil Logo Kiri & Logo Kanan otomatis dari repositori dengan proporsi asli
    async function initRepositoryLogo() {
      const statusEl = document.getElementById('repoLogoStatus');
      const repoImgEl = document.getElementById('repoLogoImg');
      const svgEl = document.getElementById('defaultInkesSvg');

      const leftResult = await loadLogoFromCandidates(LEFT_LOGO_CANDIDATES, 320);
      if (leftResult) {
        leftLogoPngDataUrl = leftResult.dataUrl;
        leftLogoAspect = leftResult.aspect;
        repoImgEl.src = './Picsart_26-11-02_07-27-49-998.png';
        repoImgEl.classList.remove('hidden');
        if (svgEl) svgEl.classList.add('hidden');
      } else {
        fallbackLogoPngDataUrl = await convertSvgToPng();
        leftLogoAspect = 1;
      }

      const rightResult = await loadLogoFromCandidates(RIGHT_LOGO_CANDIDATES, 320);
      if (rightResult) {
        rightLogoPngDataUrl = rightResult.dataUrl;
        rightLogoAspect = rightResult.aspect;
        repoImgEl.src = encodeURI(rightResult.path);
        repoImgEl.classList.remove('hidden');
        if (svgEl) svgEl.classList.add('hidden');
      } else if (!leftResult) {
        repoImgEl.classList.add('hidden');
        if (svgEl) svgEl.classList.remove('hidden');
      }

      const leftLabel = leftResult ? leftResult.path : 'Emblem Bawaan';
      const rightLabel = rightResult ? rightResult.path : 'Belum termuat';
      statusEl.textContent = `Logo Kiri: ${leftLabel} | Logo Kanan: ${rightLabel}`;
    }

    async function getLeftLogoAsset() {
      if (leftLogoPngDataUrl) return { dataUrl: leftLogoPngDataUrl, aspect: leftLogoAspect };
      if (!fallbackLogoPngDataUrl) fallbackLogoPngDataUrl = await convertSvgToPng();
      return { dataUrl: fallbackLogoPngDataUrl, aspect: 1 };
    }

    async function getRightLogoAsset() {
      if (rightLogoPngDataUrl) return { dataUrl: rightLogoPngDataUrl, aspect: rightLogoAspect };
      const res = await loadLogoFromCandidates(RIGHT_LOGO_CANDIDATES, 320);
      if (res) {
        rightLogoPngDataUrl = res.dataUrl;
        rightLogoAspect = res.aspect;
        return { dataUrl: rightLogoPngDataUrl, aspect: rightLogoAspect };
      }
      return null;
    }

    function convertSvgToPng() {
      return new Promise((resolve) => {
        const svgEl = document.getElementById('defaultInkesSvg');
        if (!svgEl) return resolve(null);
        const svgData = new XMLSerializer().serializeToString(svgEl);
        const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(svgBlob);
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = 240;
          canvas.height = 240;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, 240, 240);
          URL.revokeObjectURL(url);
          resolve(canvas.toDataURL('image/png'));
        };
        img.onerror = () => resolve(null);
        img.src = url;
      });
    }

        function compressAndAnalyzePhoto(file, maxWidth = 800, quality = 0.78) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('Gagal membaca berkas gambar'));
        reader.onload = (e) => {
          const img = new Image();
          img.onerror = () => reject(new Error('Format gambar tidak didukung'));
          img.onload = () => {
            const canvas = document.createElement('canvas');
            let width = img.width, height = img.height;
            if (width > maxWidth) {
              height = Math.round((height * maxWidth) / width);
              width = maxWidth;
            }
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);

            const aw = 160, ah = 120;
            const aCanvas = document.createElement('canvas');
            aCanvas.width = aw;
            aCanvas.height = ah;
            const aCtx = aCanvas.getContext('2d');
            aCtx.drawImage(img, 0, 0, aw, ah);
            const data = aCtx.getImageData(0, 0, aw, ah).data;
            const lum = new Float32Array(aw * ah);

            let greenPx = 0, coolPx = 0, warmPx = 0, sumBright = 0;
            for (let y = 0; y < ah; y++) {
              for (let x = 0; x < aw; x++) {
                const i = (y * aw + x) * 4;
                const r = data[i], g = data[i + 1], b = data[i + 2];
                const l = 0.299 * r + 0.587 * g + 0.114 * b;
                lum[y * aw + x] = l;
                sumBright += l;
                if (g > r + 14 && g > b + 14) greenPx++;
                if (b >= r - 8 && b >= g - 8 && l > 135) coolPx++;
                if (r > g + 12 && g > b + 4) warmPx++;
              }
            }

            let horizSteps = 0, vertEdges = 0;
            for (let y = 1; y < ah - 1; y++) {
              for (let x = 1; x < aw - 1; x++) {
                const dx = Math.abs(lum[y * aw + x + 1] - lum[y * aw + x - 1]);
                const dy = Math.abs(lum[(y + 1) * aw + x] - lum[(y - 1) * aw + x]);
                if (dy > 26 && dx < 32) horizSteps++;
                if (dx > 28 && dy < 26) vertEdges++;
              }
            }

            const n = aw * ah;
            resolve({
              dataUrl: canvas.toDataURL('image/jpeg', quality),
              features: {
                avgBright: sumBright / n,
                greenRatio: greenPx / n,
                coolRatio: coolPx / n,
                warmRatio: warmPx / n,
                horizRatio: horizSteps / n,
                vertRatio: vertEdges / n
              }
            });
          };
          img.src = e.target.result;
        };
        reader.readAsDataURL(file);
      });
    }

    function classifyPhoto(hintText, features) {
      const upper = (hintText || '').toUpperCase();

      if (/TOILET|WC|KLOSET|WASTAFEL/.test(upper)) {
        return { areaId: 'area-dalam', activityTag: 'Sanitasi & Pembersihan Toilet' };
      }
      if (/PERPUS|PERPUSTAKAAN|BUKU/.test(upper)) {
        return { areaId: 'area-dalam', activityTag: 'Dusting & Pengepelan Perpustakaan' };
      }
      if (/MUSHOLA|MASJID|SAJADAH/.test(upper)) {
        return { areaId: 'area-dalam', activityTag: 'Vacuum & Perapian Area Mushola' };
      }
      if (/KORIDOR|SELASAR|LOBI|LOBBY|TANGGA/.test(upper)) {
        return { areaId: 'area-dalam', activityTag: 'Penyapuan & Pengepelan Koridor/Lobi' };
      }
      if (/PARKIR|HALAMAN|TAMAN|TERAS|OUTDOOR|GERBANG|RUMPUT/.test(upper)) {
        return { areaId: 'area-luar', activityTag: 'Penyapuan Halaman, Parkiran & Taman' };
      }
      if (/DOSEN|TU|TENDIK|ADMIN|ADMINISTRASI|KANTOR/.test(upper)) {
        return { areaId: 'ruang-kantor', activityTag: 'Pembersihan Ruang Dosen / TU / Tendik' };
      }
      if (/LAB|LABORATORIUM|PRAKTIKUM/.test(upper)) {
        return { areaId: 'ruang-kantor', activityTag: 'Sanitasi & Pembersihan Ruang Laboratorium' };
      }
      if (/AULA|TELECON|TELECONFERENCE|CBT|OSCE|UJIAN|AUDITORIUM/.test(upper)) {
        return { areaId: 'ruang-khusus', activityTag: 'Persiapan & Pembersihan Ruang Khusus (Aula/CBT/OSCE)' };
      }
      if (/GENERAL|DEEP|KACA|PLAFON|FOGGING|CUCI BESAR/.test(upper)) {
        return { areaId: 'general-cleaning', activityTag: 'Pelaksanaan General Cleaning Menyeluruh' };
      }

      if (features) {
        if (features.greenRatio > 0.20) {
          return { areaId: 'area-luar', activityTag: 'Deteksi Visual: Area Umum Luar / Taman' };
        }
        if (features.warmRatio > 0.24 && features.vertRatio > 0.06) {
          return { areaId: 'ruang-kantor', activityTag: 'Deteksi Visual: Ruangan Kantor / Kerja' };
        }
        if (features.coolRatio > 0.26) {
          return { areaId: 'area-dalam', activityTag: 'Deteksi Visual: Keramik / Sanitasi Area Dalam' };
        }
      }

      return { areaId: 'area-dalam', activityTag: 'Pembersihan Rutin Area Umum Dalam' };
    }

    let isManualFolderOverride = false;

    function formatTodayWIBISO() {
      const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Jakarta',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).formatToParts(new Date());
      const map = {};
      parts.forEach(p => { map[p.type] = p.value; });
      return `${map.year}-${map.month}-${map.day}`;
    }

    function computeScheduleFromISO(isoStr) {
      const cleanISO = (isoStr && /^\d{4}-\d{2}-\d{2}$/.test(isoStr)) ? isoStr : formatTodayWIBISO();
      const [y, m, d] = cleanISO.split('-').map(Number);
      const utcDate = new Date(Date.UTC(y, m - 1, d, 5, 0, 0));

      const namaHariTitle = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
      const namaHariUpper = ['MINGGU', 'SENIN', 'SELASA', 'RABU', 'KAMIS', 'JUMAT', 'SABTU'];
      const namaBulan = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
      ];

      const shortEng = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Jakarta', weekday: 'short' }).format(utcDate);
      const dayIdx = Math.max(0, ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(shortEng));

      let weekNum = Math.ceil(d / 7);
      if (weekNum < 1) weekNum = 1;
      if (weekNum > 4) weekNum = 4;

      const dd = String(d).padStart(2, '0');
      const mm = String(m).padStart(2, '0');

      return {
        selectedDate: cleanISO,
        monthYearLabel: `${namaBulan[m - 1]} ${y}`,
        humanDateLabel: `${namaHariTitle[dayIdx]}, ${dd}-${mm}-${y}`,
        weekFolder: `MINGGU-${weekNum}`,
        dayFolder: namaHariUpper[dayIdx]
      };
    }

    function getAutoDriveFolderHierarchy() {
      const dateEl = document.getElementById('uploadTargetDate');
      const weekEl = document.getElementById('uploadWeekFolder');
      const dayEl = document.getElementById('uploadDayFolder');
      const derived = computeScheduleFromISO(dateEl ? dateEl.value : formatTodayWIBISO());

      return {
        selectedDate: derived.selectedDate,
        monthYearLabel: derived.monthYearLabel,
        humanDateLabel: derived.humanDateLabel,
        weekFolder: (weekEl && weekEl.value) ? weekEl.value : derived.weekFolder,
        dayFolder: (dayEl && dayEl.value) ? dayEl.value : derived.dayFolder
      };
    }

    function updateDriveFolderPreviewBadge() {
      const info = getAutoDriveFolderHierarchy();
      const sEl = document.getElementById('previewSyncDateLabel');
      const wEl = document.getElementById('previewWeekFolder');
      const dEl = document.getElementById('previewDayFolder');
      if (sEl) sEl.textContent = info.humanDateLabel;
      if (wEl) wEl.textContent = info.weekFolder;
      if (dEl) dEl.textContent = info.dayFolder;
    }

    function formatWeeklyPeriodText(weekCode, monthYearLabel) {
      const num = (weekCode || 'MINGGU-1').replace('MINGGU-', '');
      return `Minggu ke-${num} (${weekCode || 'MINGGU-1'}) — ${monthYearLabel}`;
    }

    function onReportWeekChange() {
      const repWeekEl = document.getElementById('reportWeekSelect');
      const upWeekEl = document.getElementById('uploadWeekFolder');
      const periodEl = document.getElementById('reportPeriod');
      const dateEl = document.getElementById('uploadTargetDate');
      const derived = computeScheduleFromISO(dateEl ? dateEl.value : formatTodayWIBISO());

      const chosenWeek = repWeekEl ? repWeekEl.value : derived.weekFolder;
      if (upWeekEl) upWeekEl.value = chosenWeek;
      isManualFolderOverride = true;
      if (periodEl) {
        periodEl.value = formatWeeklyPeriodText(chosenWeek, derived.monthYearLabel);
      }
      updateDriveFolderPreviewBadge();
    }

    function syncScheduleFromDateInput(forceSync = true) {
      const dateEl = document.getElementById('uploadTargetDate');
      const weekEl = document.getElementById('uploadWeekFolder');
      const repWeekEl = document.getElementById('reportWeekSelect');
      const dayEl = document.getElementById('uploadDayFolder');
      const periodEl = document.getElementById('reportPeriod');

      if (dateEl && !dateEl.value) {
        dateEl.value = formatTodayWIBISO();
      }
      const derived = computeScheduleFromISO(dateEl ? dateEl.value : formatTodayWIBISO());

      if (forceSync || !isManualFolderOverride) {
        if (weekEl) weekEl.value = derived.weekFolder;
        if (repWeekEl) repWeekEl.value = derived.weekFolder;
        if (dayEl) dayEl.value = derived.dayFolder;
        isManualFolderOverride = false;
      } else if (repWeekEl && weekEl) {
        repWeekEl.value = weekEl.value;
      }

      const activeWeek = (weekEl && weekEl.value) ? weekEl.value : derived.weekFolder;
      if (periodEl && forceSync) {
        periodEl.value = formatWeeklyPeriodText(activeWeek, derived.monthYearLabel);
      }
      updateDriveFolderPreviewBadge();
    }

    function onManualFolderDropdownChange() {
      const weekEl = document.getElementById('uploadWeekFolder');
      const repWeekEl = document.getElementById('reportWeekSelect');
      const periodEl = document.getElementById('reportPeriod');
      const dateEl = document.getElementById('uploadTargetDate');
      const derived = computeScheduleFromISO(dateEl ? dateEl.value : formatTodayWIBISO());

      isManualFolderOverride = true;
      if (repWeekEl && weekEl) repWeekEl.value = weekEl.value;
      if (periodEl && weekEl) {
        periodEl.value = formatWeeklyPeriodText(weekEl.value, derived.monthYearLabel);
      }
      updateDriveFolderPreviewBadge();
    }

    async function uploadPhotoToDrive(areaName, fileName, base64DataUrl) {
      const gasUrl = document.getElementById('gasWebhookUrl').value.trim();
      const autoUpload = document.getElementById('autoUploadToggle').checked;
      const rootFolderInput = document.getElementById('rootDriveFolderInput').value.trim();
      const scheduleInfo = getAutoDriveFolderHierarchy();

      if (!autoUpload || !gasUrl) {
        return { uploaded: false, skipped: true, reason: 'Auto-upload nonaktif / URL Apps Script belum diisi' };
      }

      if (!navigator.onLine) {
        return { uploaded: false, error: true, reason: 'Koneksi internet offline' };
      }

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 25000);

      try {
        await fetch(gasUrl, {
          method: 'POST',
          mode: 'no-cors',
          signal: controller.signal,
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            selectedDate: scheduleInfo.selectedDate,
            weekFolder: scheduleInfo.weekFolder,
            dayFolder: scheduleInfo.dayFolder,
            areaName: areaName,
            fileName: fileName,
            mimeType: 'image/jpeg',
            base64Data: base64DataUrl,
            rootFolderId: rootFolderInput
          })
        });
        clearTimeout(timeoutId);
        return {
          uploaded: true,
          weekFolder: scheduleInfo.weekFolder,
          dayFolder: scheduleInfo.dayFolder
        };
      } catch (err) {
        clearTimeout(timeoutId);
        const msg = err.name === 'AbortError'
          ? 'Waktu unggah habis (koneksi lambat)'
          : (err.message || 'Gagal terhubung ke server Google Drive');
        return { uploaded: false, error: true, reason: msg };
      }
    }

    async function processImageFilesList(files, sourceLabel = 'Foto') {
      if (!files.length) {
        showToast('Tidak Ada Foto Valid', `Tidak ditemukan berkas gambar (JPG, PNG, WEBP) pada ${sourceLabel}.`, 'warning');
        return;
      }

      const wrap = document.getElementById('progressWrapper');
      const fill = document.getElementById('progressFill');
      const pctEl = document.getElementById('progressPct');
      const titleEl = document.getElementById('progressTitle');
      const logEl = document.getElementById('detectionLog');

      wrap.classList.remove('hidden');
      logEl.innerHTML = '';

      let uploadedCount = 0;
      let failedCount = 0;
      let lastErrorReason = '';

      for (let i = 0; i < files.length; i++) {
        const f = files[i];
        const pct = Math.round(((i + 1) / files.length) * 100);
        fill.style.width = pct + '%';
        pctEl.textContent = pct + '%';
        titleEl.textContent = `Memproses ${i + 1}/${files.length}: ${f.name}`;

        try {
          const { dataUrl, features } = await compressAndAnalyzePhoto(f);
          const result = classifyPhoto(f.name, features);
          const target = areasData.find(a => a.id === result.areaId);

          if (target) {
            target.sampleImage = dataUrl;
            target.detectedTag = result.activityTag;

            const uploadRes = await uploadPhotoToDrive(target.category, f.name, dataUrl);
            if (uploadRes.uploaded) {
              uploadedCount++;
              logEl.innerHTML += `<div>✓ <strong>${f.name}</strong> &rarr; Sampel: <span class="text-[#7A1420] font-bold">${target.category}</span> &rarr; Drive: <span class="text-emerald-700 font-semibold">${uploadRes.weekFolder} / ${uploadRes.dayFolder}</span></div>`;
            } else if (uploadRes.error) {
              failedCount++;
              lastErrorReason = uploadRes.reason;
              logEl.innerHTML += `<div>✗ <strong>${f.name}</strong> &rarr; <span class="text-[#7A1420] font-bold">${target.category}</span> &rarr; <span class="text-red-600 font-semibold">Gagal unggah (${uploadRes.reason})</span></div>`;
            } else {
              logEl.innerHTML += `<div>✓ <strong>${f.name}</strong> &rarr; <span class="text-[#7A1420] font-bold">${target.category}</span> (${result.activityTag})</div>`;
            }
          }
        } catch (err) {
          failedCount++;
          lastErrorReason = err.message || 'Berkas rusak';
          logEl.innerHTML += `<div>✗ <strong>${f.name}</strong> &rarr; <span class="text-red-600 font-semibold">Gagal memproses (${lastErrorReason})</span></div>`;
        }
      }

      persistData();
      renderAreas();

      if (failedCount > 0 && uploadedCount === 0) {
        titleEl.textContent = `Selesai filter ${files.length} foto, namun gagal mengunggah ke Google Drive.`;
        showToast(
          'Gagal Mengunggah ke Google Drive',
          `${failedCount} foto gagal terkirim (${lastErrorReason}). Periksa koneksi internet Anda lalu coba lagi.`,
          'error'
        );
      } else if (failedCount > 0) {
        titleEl.textContent = `Selesai: ${uploadedCount} foto terkirim ke Drive, ${failedCount} foto gagal.`;
        showToast(
          'Unggah Selesai Sebagian',
          `${uploadedCount} foto berhasil masuk ke folder area Drive, ${failedCount} foto gagal (${lastErrorReason}).`,
          'warning'
        );
      } else if (uploadedCount > 0) {
        titleEl.textContent = `Berhasil mengekstrak, memfilter & mengunggah ${uploadedCount} foto ke folder area Google Drive!`;
        showToast(
          'Proses & Unggah Berhasil',
          `${uploadedCount} foto berhasil diproses dan diunggah otomatis ke folder area Google Drive.`,
          'success'
        );
      } else {
        titleEl.textContent = `Selesai memfilter ${files.length} foto ke masing-masing area.`;
        showToast(
          'Filter Foto Selesai',
          `${files.length} foto berhasil dikelompokkan ke kategori area (Auto-upload Drive nonaktif).`,
          'success'
        );
      }
    }

    async function handleZipUpload(event) {
      const zipFile = event.target.files && event.target.files[0];
      if (!zipFile) return;

      if (!window.JSZip) {
        showToast('Pustaka ZIP Belum Siap', 'JSZip gagal dimuat. Periksa koneksi internet Anda lalu muat ulang halaman.', 'error');
        event.target.value = '';
        return;
      }

      const wrap = document.getElementById('progressWrapper');
      const fill = document.getElementById('progressFill');
      const pctEl = document.getElementById('progressPct');
      const titleEl = document.getElementById('progressTitle');
      const logEl = document.getElementById('detectionLog');

      wrap.classList.remove('hidden');
      logEl.innerHTML = '';
      fill.style.width = '10%';
      pctEl.textContent = '10%';
      titleEl.textContent = `Mengekstrak arsip ZIP: ${zipFile.name}...`;

      try {
        const zip = await JSZip.loadAsync(zipFile);
        const extractedFiles = [];
        const entries = Object.values(zip.files);

        for (let idx = 0; idx < entries.length; idx++) {
          const entry = entries[idx];
          if (entry.dir) continue;
          // Abaikan file metadata macOS (__MACOSX / .DS_Store)
          if (entry.name.startsWith('__MACOSX/') || entry.name.split('/').pop().startsWith('.')) continue;

          const baseName = entry.name.split('/').pop();
          if (!/\.(jpe?g|png|webp|bmp)$/i.test(baseName)) continue;

          const ext = (baseName.match(/\.(jpe?g|png|webp|bmp)$/i)[1] || 'jpg').toLowerCase();
          const mimeType = ext === 'png' ? 'image/png' : (ext === 'webp' ? 'image/webp' : 'image/jpeg');
          const blob = await entry.async('blob');
          const fileObj = new File([blob], baseName, { type: mimeType });
          extractedFiles.push(fileObj);

          const extractPct = Math.min(35, 10 + Math.round(((idx + 1) / Math.max(1, entries.length)) * 25));
          fill.style.width = extractPct + '%';
          pctEl.textContent = extractPct + '%';
          titleEl.textContent = `Mengekstrak berkas dalam ZIP (${extractedFiles.length} foto ditemukan)...`;
        }

        event.target.value = '';

        if (!extractedFiles.length) {
          fill.style.width = '0%';
          pctEl.textContent = '0%';
          titleEl.textContent = 'Tidak ditemukan foto di dalam file .ZIP.';
          showToast('File .ZIP Kosong / Tanpa Foto', `Tidak ada berkas gambar (JPG, PNG, WEBP) di dalam "${zipFile.name}".`, 'warning');
          return;
        }

        showToast('Ekstrak .ZIP Berhasil', `${extractedFiles.length} foto berhasil diekstrak dari "${zipFile.name}". Memulai filter otomatis...`, 'success');
        await processImageFilesList(extractedFiles, `file ZIP "${zipFile.name}"`);
      } catch (err) {
        event.target.value = '';
        fill.style.width = '0%';
        pctEl.textContent = '0%';
        titleEl.textContent = 'Gagal mengekstrak file .ZIP.';
        showToast('Gagal Mengekstrak File .ZIP', err.message || 'Pastikan berkas .ZIP tidak rusak atau terenkripsi sandi.', 'error');
      }
    }

    async function handleBatchUpload(event) {
      const files = Array.from(event.target.files || []).filter(f =>
        (f.type && f.type.startsWith('image/')) || /\.(jpe?g|png|webp|bmp|heic)$/i.test(f.name)
      );
      event.target.value = '';
      await processImageFilesList(files, 'pilihan galeri');
    }

    async function handleSingleSampleUpload(areaId, event) {
      const file = event.target.files[0];
      if (!file) return;
      try {
        const { dataUrl, features } = await compressAndAnalyzePhoto(file);
        const result = classifyPhoto(file.name, features);
        const target = areasData.find(a => a.id === areaId);
        if (target) {
          target.sampleImage = dataUrl;
          target.detectedTag = result.activityTag;
          const uploadRes = await uploadPhotoToDrive(target.category, file.name, dataUrl);
          persistData();
          renderAreas();
          if (uploadRes.error) {
            showToast(
              'Sampel Terpasang, Unggah Drive Gagal',
              `Foto sampel ${target.category} terpasang di laporan, tetapi gagal unggah ke Drive (${uploadRes.reason}).`,
              'error'
            );
          } else if (uploadRes.uploaded) {
            showToast(
              'Unggah Sampel Berhasil',
              `Foto sampel ${target.category} terpasang dan berhasil dikirim ke Google Drive.`,
              'success'
            );
          } else {
            showToast('Sampel Diperbarui', `Foto sampel untuk ${target.category} berhasil dipasang.`, 'success');
          }
        }
      } catch (err) {
        showToast('Gagal Memproses Foto', err.message || 'Berkas gambar tidak dapat dibaca.', 'error');
      }
    }

    function removeSampleImage(areaId) {
      const target = areasData.find(a => a.id === areaId);
      if (target) {
        target.sampleImage = null;
        persistData();
        renderAreas();
        showToast('Foto Sampel Dihapus', `Sampel foto pada area ${target.category} telah dikosongkan.`, 'warning');
      }
    }

    function updateField(areaId, field, value) {
      const target = areasData.find(a => a.id === areaId);
      if (target) {
        target[field] = value;
        persistData();
      }
    }

    function applyRootLinkToEmpty() {
      const rootUrl = document.getElementById('rootDriveFolderInput').value.trim();
      if (!rootUrl || !rootUrl.startsWith('http')) {
        showToast('Tautan Belum Valid', 'Masukkan URL folder Google Drive induk yang diawali https:// terlebih dahulu.', 'warning');
        return;
      }
      let count = 0;
      areasData.forEach(item => {
        if (!item.driveLink) {
          item.driveLink = rootUrl;
          count++;
        }
      });
      persistData();
      renderAreas();
      showToast('Tautan Diterapkan', `${count} kolom area yang kosong telah diisi tautan folder induk.`, 'success');
    }

    function openRootDrive() {
      const rootUrl = document.getElementById('rootDriveFolderInput').value.trim();
      if (!rootUrl) {
        showToast('Tautan Folder Kosong', 'Isi tautan folder induk Google Drive terlebih dahulu pada kolom di atas.', 'warning');
        return;
      }
      window.open(rootUrl, '_blank', 'noopener,noreferrer');
    }

    function openRowDriveLink(areaId) {
      const target = areasData.find(a => a.id === areaId);
      const url = (target && target.driveLink) || document.getElementById('rootDriveFolderInput').value.trim();
      if (!url) {
        showToast('Tautan Belum Tersedia', 'Tempelkan tautan folder Google Drive pada area ini terlebih dahulu.', 'warning');
        return;
      }
      window.open(url, '_blank', 'noopener,noreferrer');
    }

    function openAddModal() {
      document.getElementById('addAreaModal').classList.remove('hidden');
      document.getElementById('addAreaModal').classList.add('flex');
    }

    function closeAddModal() {
      document.getElementById('addAreaModal').classList.add('hidden');
      document.getElementById('addAreaModal').classList.remove('flex');
    }

    function saveNewArea() {
      const catType = document.getElementById('newCategoryType').value;
      const areaName = document.getElementById('newAreaName').value.trim();
      const subText = document.getElementById('newSubAreas').value.trim();
      const actDesc = document.getElementById('newActivityDesc').value.trim();
      const driveUrl = document.getElementById('newDriveLink').value.trim();

      if (!areaName) {
        showToast('Data Belum Lengkap', 'Nama Area atau Kegiatan wajib diisi sebelum menyimpan.', 'warning');
        return;
      }

      areasData.push({
        id: 'custom-' + Date.now(),
        category: `${catType}: ${areaName}`,
        subAreas: subText ? subText.split(',').map(s => s.trim()) : [areaName],
        editableTitle: true,
        customSubText: subText || areaName,
        activity: actDesc || `Pembersihan dan penataan area/kegiatan ${areaName}.`,
        detectedTag: 'Area / Kegiatan Tambahan',
        sampleImage: null,
        driveLink: driveUrl || '',
        isCustom: true
      });

      document.getElementById('newAreaName').value = '';
      document.getElementById('newSubAreas').value = '';
      document.getElementById('newActivityDesc').value = '';
      document.getElementById('newDriveLink').value = '';
      closeAddModal();
      persistData();
      renderAreas();
      showToast('Area Berhasil Ditambahkan', `"${areaName}" telah ditambahkan ke daftar rekapitulasi laporan.`, 'success');
    }

    function deleteArea(areaId) {
      if (confirm('Hapus baris area/kegiatan tambahan ini dari laporan?')) {
        areasData = areasData.filter(a => a.id !== areaId);
        persistData();
        renderAreas();
        showToast('Area Dihapus', 'Baris area tambahan berhasil dihapus.', 'warning');
      }
    }

    function resetToDefault() {
      if (confirm('Kembalikan daftar area mingguan ke 5 kategori standar?')) {
        areasData = JSON.parse(JSON.stringify(DEFAULT_AREAS));
        persistData();
        renderAreas();
        showToast('Daftar Area Direset', 'Daftar area mingguan dikembalikan ke 5 kategori standar.', 'success');
      }
    }

    function renderAreas() {
      const container = document.getElementById('areaContainer');
      container.innerHTML = '';

      areasData.forEach((item, index) => {
        const badgesHtml = item.subAreas.map(sub =>
          `<span class="inline-block bg-slate-100 text-[#0F294A] border border-slate-300 text-[11px] font-semibold px-2.5 py-0.5 rounded">${sub}</span>`
        ).join(' ');

        const card = document.createElement('div');
        card.className = 'bg-white rounded-xl shadow-xs border border-slate-300 p-5 transition hover:border-[#0F294A]';
        card.innerHTML = `
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div class="lg:col-span-6 space-y-3">
              <div class="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                <div class="flex items-center gap-2.5">
                  <span class="bg-[#0F294A] text-[#F5C84C] text-xs font-bold w-6 h-6 rounded-md flex items-center justify-center shrink-0">${index + 1}</span>
                  ${item.editableTitle
                    ? `<input type="text" value="${item.category}" onchange="updateField('${item.id}', 'category', this.value)" class="font-bold text-[#0F294A] text-sm sm:text-base border-b border-dashed border-slate-400 focus:border-[#7A1420] focus:outline-none bg-transparent w-full" />`
                    : `<h3 class="font-bold text-[#0F294A] text-sm sm:text-base">${item.category}</h3>`
                  }
                </div>
                ${item.isCustom
                  ? `<button type="button" onclick="deleteArea('${item.id}')" class="text-[#7A1420] hover:underline text-xs flex items-center gap-1 font-semibold shrink-0"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i> Hapus</button>`
                  : ''
                }
              </div>

              ${item.id === 'general-cleaning' || item.editableTitle
                ? `<div>
                    <label class="block text-[11px] font-semibold text-slate-600 mb-1">Rincian Cakupan Pekerjaan:</label>
                    <input type="text" value="${item.customSubText || item.subAreas.join(', ')}" onchange="updateField('${item.id}', 'customSubText', this.value)" class="w-full text-xs border border-slate-300 rounded-lg px-3 py-1.5 bg-slate-50 focus:ring-2 focus:ring-[#0F294A] focus:outline-none" />
                  </div>`
                : `<div class="flex flex-wrap gap-1.5">${badgesHtml}</div>`
              }

              <div>
                <label class="block text-[11px] font-semibold text-slate-600 mb-1">Uraian Aktivitas Kebersihan &amp; Pemeliharaan:</label>
                <textarea rows="2" onchange="updateField('${item.id}', 'activity', this.value)" class="w-full text-xs text-slate-800 border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0F294A] focus:outline-none leading-relaxed">${item.activity}</textarea>
              </div>

              <div>
                <label class="block text-[11px] font-semibold text-[#0F294A] mb-1 flex items-center gap-1">
                  <i data-lucide="folder-symlink" class="w-3.5 h-3.5 text-[#7A1420]"></i> Tautan Subfolder Google Drive Area (Opsional):
                </label>
                <div class="flex gap-1.5">
                  <input type="url" value="${item.driveLink}" placeholder="Tempel tautan subfolder Google Drive area ini..." onchange="updateField('${item.id}', 'driveLink', this.value)" class="flex-1 text-xs text-blue-700 border border-slate-300 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-[#0F294A] focus:outline-none" />
                  <button type="button" onclick="openRowDriveLink('${item.id}')" title="Buka folder di tab baru" class="bg-slate-100 hover:bg-slate-200 text-[#0F294A] border border-slate-300 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition">
                    <i data-lucide="external-link" class="w-3.5 h-3.5"></i> Buka
                  </button>
                </div>
              </div>
            </div>

            <div class="lg:col-span-6 bg-slate-50 rounded-lg border border-slate-200 p-4 flex flex-col sm:flex-row items-center gap-4">
              <div class="w-full sm:w-48 h-36 bg-white border border-slate-300 rounded-lg flex items-center justify-center overflow-hidden relative shrink-0 shadow-2xs">
                ${item.sampleImage
                  ? `<img src="${item.sampleImage}" alt="Sampel ${item.category}" class="w-full h-full sample-preview" />
                     <button type="button" onclick="removeSampleImage('${item.id}')" title="Hapus foto sampel" class="absolute top-1.5 right-1.5 bg-[#08182E]/85 hover:bg-[#7A1420] text-white p-1 rounded transition">
                       <i data-lucide="x" class="w-3.5 h-3.5"></i>
                     </button>`
                  : `<div class="text-center p-3 text-slate-400">
                       <i data-lucide="image" class="w-7 h-7 mx-auto mb-1 opacity-60"></i>
                       <span class="text-[11px] block">Belum ada foto sampel</span>
                     </div>`
                }
              </div>

              <div class="flex-1 space-y-2.5 w-full">
                <div class="inline-flex items-center gap-1.5 bg-white border border-slate-300 text-[#0F294A] text-[11px] font-bold px-2.5 py-1 rounded-md shadow-2xs">
                  <i data-lucide="check-square" class="w-3.5 h-3.5 text-[#7A1420]"></i> ${item.detectedTag}
                </div>
                <p class="text-xs text-slate-600 leading-relaxed">
                  Ditampilkan sebagai <strong>1 foto sampel</strong> perwakilan area pada lampiran tabel dokumen Word, Excel, dan PDF.
                </p>
                <div class="pt-0.5">
                  <label class="cursor-pointer inline-flex items-center gap-1.5 bg-white hover:bg-slate-100 text-[#0F294A] border border-[#0F294A] text-xs font-semibold px-3 py-1.5 rounded-lg transition">
                    <i data-lucide="camera" class="w-3.5 h-3.5 text-[#7A1420]"></i> ${item.sampleImage ? 'Ganti Foto Sampel' : 'Unggah 1 Foto Sampel'}
                    <input type="file" accept="image/*" class="hidden" onchange="handleSingleSampleUpload('${item.id}', event)" />
                  </label>
                </div>
              </div>
            </div>
          </div>
        `;
        container.appendChild(card);
      });

      lucide.createIcons();
    }

    function dataUrlToUint8Array(dataUrl) {
      const base64 = dataUrl.split(',')[1];
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      return bytes;
    }

    // ========================================================================
    // 1. EKSPOR RESMI MICROSOFT WORD (.docx) DENGAN HYPERLINK AKTIF
    // ========================================================================
    async function exportToWord() {
      try {
        if (!window.docx) {
          throw new Error('Pustaka Word (docx.js) gagal dimuat. Periksa koneksi internet Anda.');
        }

        const {
          Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
          WidthType, AlignmentType, BorderStyle, VerticalAlign, ImageRun,
          ExternalHyperlink, ShadingType, PageOrientation
        } = window.docx;

        const period = document.getElementById('reportPeriod').value.trim() || '-';
        const author = document.getElementById('reportAuthor').value.trim() || '-';
        const leader = document.getElementById('reportLeader').value.trim() || '....................................';
        const rootLink = document.getElementById('rootDriveFolderInput').value.trim();
        const leftLogoAsset = await getLeftLogoAsset();
        const rightLogoAsset = await getRightLogoAsset();

        const kopBottomBorder = {
          top: { style: BorderStyle.NONE },
          bottom: { style: BorderStyle.DOUBLE, size: 18, color: '7A1420' },
          left: { style: BorderStyle.NONE },
          right: { style: BorderStyle.NONE }
        };

        // Kop Surat Formal (Logo Kiri + Judul & Identitas Tengah + Logo Kanan, proporsional & tanpa garis vertikal)
        const headerCells = [];
        if (leftLogoAsset && leftLogoAsset.dataUrl) {
          const leftDim = getScaledDimensions(leftLogoAsset.aspect, 84, 76);
          headerCells.push(
            new TableCell({
              width: { size: 14, type: WidthType.PERCENTAGE },
              verticalAlign: VerticalAlign.CENTER,
              borders: kopBottomBorder,
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [
                    new ImageRun({
                      data: dataUrlToUint8Array(leftLogoAsset.dataUrl),
                      transformation: { width: leftDim.width, height: leftDim.height }
                    })
                  ]
                })
              ]
            })
          );
        }

        const titleParagraphs = [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 50 },
            children: [
              new TextRun({
                text: REPORT_TITLE_TEXT,
                bold: true,
                size: 30,
                color: '0F294A',
                font: 'Calibri'
              })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 50 },
            children: [
              new TextRun({
                text: INSTITUTION_NAME.toUpperCase(),
                bold: true,
                size: 20,
                color: '7A1420',
                font: 'Calibri'
              })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: rootLink && rootLink.startsWith('http') ? 50 : 120 },
            children: [
              new TextRun({ text: 'Periode Laporan: ', size: 21, color: '334155', font: 'Calibri' }),
              new TextRun({ text: period, bold: true, size: 22, color: '0F294A', font: 'Calibri' })
            ]
          })
        ];

        if (rootLink && rootLink.startsWith('http')) {
          titleParagraphs.push(
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { after: 120 },
              children: [
                new TextRun({ text: 'Arsip Dokumentasi Lengkap (Google Drive): ', bold: true, size: 20, color: '0F294A', font: 'Calibri' }),
                new ExternalHyperlink({
                  link: rootLink,
                  children: [
                    new TextRun({
                      text: rootLink,
                      style: 'Hyperlink',
                      color: '1D4ED8',
                      underline: {},
                      size: 20,
                      font: 'Calibri'
                    })
                  ]
                })
              ]
            })
          );
        }

        const hasLeft = Boolean(leftLogoAsset && leftLogoAsset.dataUrl);
        const hasRight = Boolean(rightLogoAsset && rightLogoAsset.dataUrl);
        const centerWidth = (hasLeft && hasRight) ? 72 : ((hasLeft || hasRight) ? 86 : 100);
        headerCells.push(
          new TableCell({
            width: { size: centerWidth, type: WidthType.PERCENTAGE },
            verticalAlign: VerticalAlign.CENTER,
            borders: kopBottomBorder,
            children: titleParagraphs
          })
        );

        if (hasRight) {
          const rightDim = getScaledDimensions(rightLogoAsset.aspect, 84, 76);
          headerCells.push(
            new TableCell({
              width: { size: 14, type: WidthType.PERCENTAGE },
              verticalAlign: VerticalAlign.CENTER,
              borders: kopBottomBorder,
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [
                    new ImageRun({
                      data: dataUrlToUint8Array(rightLogoAsset.dataUrl),
                      transformation: { width: rightDim.width, height: rightDim.height }
                    })
                  ]
                })
              ]
            })
          );
        }

        const kopTable = new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          borders: {
            top: { style: BorderStyle.NONE },
            bottom: { style: BorderStyle.DOUBLE, size: 18, color: '7A1420' },
            left: { style: BorderStyle.NONE },
            right: { style: BorderStyle.NONE },
            insideVertical: { style: BorderStyle.NONE },
            insideHorizontal: { style: BorderStyle.NONE }
          },
          rows: [new TableRow({ children: headerCells })]
        });

        // Header Tabel Utama (5 Kolom Formal - Polos Putih)
        const colWidths = [6, 20, 24, 32, 18];
        const headers = ['No', 'Kategori Area', 'Sub-Area / Cakupan', 'Deskripsi Aktivitas', 'Contoh Foto (1 Sampel)'];

        const uniformBlackBorder = {
          top: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
          bottom: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
          left: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
          right: { style: BorderStyle.SINGLE, size: 6, color: '000000' }
        };

        const tableHeaderRow = new TableRow({
          tableHeader: true,
          children: headers.map((text, idx) =>
            new TableCell({
              width: { size: colWidths[idx], type: WidthType.PERCENTAGE },
              verticalAlign: VerticalAlign.CENTER,
              shading: { fill: 'FFFFFF', type: ShadingType.CLEAR, color: 'auto' },
              borders: uniformBlackBorder,
              margins: { top: 110, bottom: 110, left: 100, right: 100 },
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [
                    new TextRun({
                      text,
                      bold: true,
                      color: '000000',
                      size: 20,
                      font: 'Calibri'
                    })
                  ]
                })
              ]
            })
          )
        });

        const dataRows = areasData.map((item, idx) => {
          const subText = (item.id === 'general-cleaning' || item.editableTitle)
            ? (item.customSubText || item.subAreas.join(', '))
            : item.subAreas.join(', ');
          const rowBg = 'FFFFFF';

          const photoParagraph = item.sampleImage
            ? new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new ImageRun({
                    data: dataUrlToUint8Array(item.sampleImage),
                    transformation: { width: 135, height: 92 }
                  })
                ]
              })
            : new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    text: '(Belum ada foto sampel)',
                    italics: true,
                    size: 18,
                    color: '000000',
                    font: 'Calibri'
                  })
                ]
              });

          return new TableRow({
            cantSplit: true,
            children: [
              new TableCell({
                width: { size: colWidths[0], type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.CENTER,
                shading: { fill: rowBg, type: ShadingType.CLEAR, color: 'auto' },
                borders: uniformBlackBorder,
                margins: { top: 90, bottom: 90, left: 80, right: 80 },
                children: [
                  new Paragraph({
                    alignment: AlignmentType.CENTER,
                    children: [new TextRun({ text: String(idx + 1), bold: true, size: 20, color: '000000', font: 'Calibri' })]
                  })
                ]
              }),
              new TableCell({
                width: { size: colWidths[1], type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.CENTER,
                shading: { fill: rowBg, type: ShadingType.CLEAR, color: 'auto' },
                borders: uniformBlackBorder,
                margins: { top: 90, bottom: 90, left: 100, right: 100 },
                children: [
                  new Paragraph({
                    children: [new TextRun({ text: item.category, bold: true, size: 20, color: '000000', font: 'Calibri' })]
                  })
                ]
              }),
              new TableCell({
                width: { size: colWidths[2], type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.CENTER,
                shading: { fill: rowBg, type: ShadingType.CLEAR, color: 'auto' },
                borders: uniformBlackBorder,
                margins: { top: 90, bottom: 90, left: 100, right: 100 },
                children: [
                  new Paragraph({
                    children: [new TextRun({ text: subText, size: 20, color: '000000', font: 'Calibri' })]
                  })
                ]
              }),
              new TableCell({
                width: { size: colWidths[3], type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.CENTER,
                shading: { fill: rowBg, type: ShadingType.CLEAR, color: 'auto' },
                borders: uniformBlackBorder,
                margins: { top: 90, bottom: 90, left: 100, right: 100 },
                children: [
                  new Paragraph({
                    children: [new TextRun({ text: item.activity, size: 20, color: '000000', font: 'Calibri' })]
                  })
                ]
              }),
              new TableCell({
                width: { size: colWidths[4], type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.CENTER,
                shading: { fill: rowBg, type: ShadingType.CLEAR, color: 'auto' },
                borders: uniformBlackBorder,
                margins: { top: 90, bottom: 90, left: 80, right: 80 },
                children: [photoParagraph]
              })
            ]
          });
        });

        const mainTable = new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          borders: {
            top: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
            bottom: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
            left: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
            right: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
            insideHorizontal: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
            insideVertical: { style: BorderStyle.SINGLE, size: 6, color: '000000' }
          },
          rows: [tableHeaderRow, ...dataRows]
        });

        // Blok Tanda Tangan Resmi (2 Kolom Tanpa Garis)
        const noBorders = {
          top: { style: BorderStyle.NONE },
          bottom: { style: BorderStyle.NONE },
          left: { style: BorderStyle.NONE },
          right: { style: BorderStyle.NONE }
        };

        const signTable = new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({
              cantSplit: true,
              children: [
                new TableCell({
                  width: { size: 50, type: WidthType.PERCENTAGE },
                  borders: noBorders,
                  children: [
                    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Mengetahui,', size: 21, color: '000000', font: 'Calibri' })] }),
                    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 720 }, children: [new TextRun({ text: 'Pimpinan / Kepala Bagian', bold: true, size: 21, color: '000000', font: 'Calibri' })] }),
                    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: `( ${leader} )`, bold: true, size: 21, color: '000000', font: 'Calibri' })] })
                  ]
                }),
                new TableCell({
                  width: { size: 50, type: WidthType.PERCENTAGE },
                  borders: noBorders,
                  children: [
                    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Dibuat oleh,', size: 21, color: '000000', font: 'Calibri' })] }),
                    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 720 }, children: [new TextRun({ text: 'CS-INKES', bold: true, size: 21, color: '000000', font: 'Calibri' })] }),
                    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: `( ${author} )`, bold: true, size: 21, color: '000000', font: 'Calibri' })] })
                  ]
                })
              ]
            })
          ]
        });

        const doc = new Document({
          sections: [
            {
              properties: {
                page: {
                  size: { orientation: PageOrientation.LANDSCAPE },
                  margin: { top: 720, bottom: 720, left: 720, right: 720 }
                }
              },
              children: [
                kopTable,
                new Paragraph({ spacing: { after: 160 }, children: [] }),
                mainTable,
                new Paragraph({ spacing: { after: 280 }, children: [] }),
                signTable
              ]
            }
          ]
        });

        const blob = await Packer.toBlob(doc);
        saveAs(blob, `Laporan_Mingguan_CS_INKES_${period.replace(/[^a-zA-Z0-9_-]+/g, '_')}.docx`);
        showToast('Download Word (.docx) Berhasil', 'Dokumen Word resmi lengkap dengan kop logo, foto sampel & link aktif berhasil diunduh.', 'success');
      } catch (err) {
        showToast('Gagal Membuat File Word', err.message || 'Terjadi kesalahan saat menyusun dokumen Word (.docx).', 'error');
      }
    }

    // ========================================================================
    // 2. EKSPOR RESMI PDF DENGAN LOGO INKES & TANGGAL TEBAL
    // ========================================================================
    async function exportToPDF() {
      try {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });

        const period = document.getElementById('reportPeriod').value.trim() || '-';
        const author = document.getElementById('reportAuthor').value.trim() || '-';
        const leader = document.getElementById('reportLeader').value.trim() || '....................................';
        const rootLink = document.getElementById('rootDriveFolderInput').value.trim();
        const leftLogoAsset = await getLeftLogoAsset();
        const rightLogoAsset = await getRightLogoAsset();

        if (leftLogoAsset && leftLogoAsset.dataUrl) {
          const lDim = getScaledDimensions(leftLogoAsset.aspect, 24, 21);
          const lx = 14 + (24 - lDim.width) / 2;
          const ly = 9 + (21 - lDim.height) / 2;
          doc.addImage(leftLogoAsset.dataUrl, 'PNG', lx, ly, lDim.width, lDim.height);
        }
        if (rightLogoAsset && rightLogoAsset.dataUrl) {
          const rDim = getScaledDimensions(rightLogoAsset.aspect, 24, 21);
          const rx = 259 + (24 - rDim.width) / 2;
          const ry = 9 + (21 - rDim.height) / 2;
          doc.addImage(rightLogoAsset.dataUrl, 'PNG', rx, ry, rDim.width, rDim.height);
        }

        const centerX = 148.5;

        doc.setFontSize(14.5);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(15, 41, 74);
        doc.text(REPORT_TITLE_TEXT, centerX, 14, { align: 'center' });

        doc.setFontSize(9.5);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(122, 20, 32);
        doc.text(INSTITUTION_NAME.toUpperCase(), centerX, 19.5, { align: 'center' });

        doc.setFontSize(10);
        const prefixLabel = 'Periode Laporan: ';
        doc.setFont('helvetica', 'normal');
        const prefixW = doc.getTextWidth(prefixLabel);
        doc.setFont('helvetica', 'bold');
        const periodW = doc.getTextWidth(period);
        const totalPeriodW = prefixW + periodW;
        const startPeriodX = centerX - totalPeriodW / 2;

        doc.setFont('helvetica', 'normal');
        doc.setTextColor(51, 65, 85);
        doc.text(prefixLabel, startPeriodX, 25);

        doc.setFont('helvetica', 'bold');
        doc.setTextColor(15, 41, 74);
        doc.text(period, startPeriodX + prefixW, 25);

        doc.setDrawColor(122, 20, 32);
        doc.setLineWidth(0.9);
        doc.line(14, 31, 283, 31);
        doc.setDrawColor(212, 155, 26);
        doc.setLineWidth(0.45);
        doc.line(14, 32.3, 283, 32.3);

        let startYTable = 36.5;
        if (rootLink && rootLink.startsWith('http')) {
          doc.setFontSize(9);
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(15, 41, 74);
          const linkPrefix = 'Arsip Dokumentasi Lengkap (Google Drive): ';
          doc.text(linkPrefix, 14, 37.5);
          const linkX = 14 + doc.getTextWidth(linkPrefix);
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(29, 78, 216);
          doc.textWithLink(rootLink, linkX, 37.5, { url: rootLink });
          startYTable = 41.5;
        }

        const tableRows = areasData.map((item, idx) => {
          const subText = (item.id === 'general-cleaning' || item.editableTitle)
            ? (item.customSubText || item.subAreas.join(', '))
            : item.subAreas.join(', ');

          return [
            idx + 1,
            item.category,
            subText,
            item.activity,
            ''
          ];
        });

        doc.autoTable({
          startY: startYTable,
          head: [['No', 'Kategori Area', 'Sub-Area / Cakupan', 'Deskripsi Aktivitas', 'Contoh Foto (1 Sampel)']],
          body: tableRows,
          theme: 'grid',
          styles: { fontSize: 8.5, cellPadding: 3.2, valign: 'middle', textColor: [0, 0, 0], lineColor: [0, 0, 0], lineWidth: 0.25 },
          headStyles: { fillColor: [255, 255, 255], textColor: [0, 0, 0], fontStyle: 'bold', halign: 'center', lineColor: [0, 0, 0], lineWidth: 0.25 },
          bodyStyles: { fillColor: [255, 255, 255], textColor: [0, 0, 0], lineColor: [0, 0, 0], lineWidth: 0.25 },
          columnStyles: {
            0: { cellWidth: 12, halign: 'center', fontStyle: 'bold', textColor: [0, 0, 0] },
            1: { cellWidth: 44, fontStyle: 'bold', textColor: [0, 0, 0] },
            2: { cellWidth: 56, textColor: [0, 0, 0] },
            3: { cellWidth: 105, textColor: [0, 0, 0] },
            4: { cellWidth: 52, minCellHeight: 28, halign: 'center', textColor: [0, 0, 0] }
          },
          didDrawCell: function (data) {
            if (data.section === 'body') {
              const rowItem = areasData[data.row.index];
              if (data.column.index === 4 && rowItem.sampleImage) {
                const imgWidth = 36;
                const imgHeight = 23;
                const x = data.cell.x + (data.cell.width - imgWidth) / 2;
                const y = data.cell.y + (data.cell.height - imgHeight) / 2;
                doc.addImage(rowItem.sampleImage, 'JPEG', x, y, imgWidth, imgHeight);
              }
            }
          }
        });

        let finalY = doc.lastAutoTable.finalY + 12;
        if (finalY > 170) {
          doc.addPage();
          finalY = 20;
        }
        doc.setFontSize(9.5);
        doc.setTextColor(0, 0, 0);
        doc.setFont('helvetica', 'normal');
        doc.text('Mengetahui,', 62, finalY, { align: 'center' });
        doc.setFont('helvetica', 'bold');
        doc.text('Pimpinan / Kepala Bagian', 62, finalY + 5, { align: 'center' });
        doc.text(`( ${leader} )`, 62, finalY + 23, { align: 'center' });

        doc.setFont('helvetica', 'normal');
        doc.text('Dibuat oleh,', 228, finalY, { align: 'center' });
        doc.setFont('helvetica', 'bold');
        doc.text('CS-INKES', 228, finalY + 5, { align: 'center' });
        doc.text(`( ${author} )`, 228, finalY + 23, { align: 'center' });

        doc.save(`Laporan_Mingguan_CS_INKES_${period.replace(/[^a-zA-Z0-9_-]+/g, '_')}.pdf`);
        showToast('Download PDF Berhasil', 'Dokumen laporan PDF formal berhasil diunduh ke perangkat Anda.', 'success');
      } catch (err) {
        showToast('Gagal Membuat File PDF', err.message || 'Terjadi kesalahan saat membuat berkas PDF.', 'error');
      }
    }

    // ========================================================================
    // 3. EKSPOR RESMI EXCEL (.xlsx) DENGAN LOGO INKES & TANGGAL TEBAL
    // ========================================================================
    async function exportToExcel() {
      try {
        const workbook = new ExcelJS.Workbook();
        const sheet = workbook.addWorksheet('Laporan Mingguan CS-INKES');

        const period = document.getElementById('reportPeriod').value.trim() || '-';
        const author = document.getElementById('reportAuthor').value.trim() || '-';
        const leader = document.getElementById('reportLeader').value.trim() || '....................................';
        const rootLink = document.getElementById('rootDriveFolderInput').value.trim();
        const leftLogoAsset = await getLeftLogoAsset();
        const rightLogoAsset = await getRightLogoAsset();

        sheet.columns = [
          { width: 16 },
          { width: 26 },
          { width: 34 },
          { width: 54 },
          { width: 28 }
        ];

        sheet.getRow(1).height = 26;
        sheet.getRow(2).height = 20;
        sheet.getRow(3).height = 20;
        sheet.getRow(4).height = 19;

        if (leftLogoAsset && leftLogoAsset.dataUrl) {
          const lDim = getScaledDimensions(leftLogoAsset.aspect, 78, 74);
          const leftLogoId = workbook.addImage({
            base64: leftLogoAsset.dataUrl,
            extension: 'png'
          });
          sheet.addImage(leftLogoId, {
            tl: { col: 0.2, row: 0.25 },
            ext: { width: lDim.width, height: lDim.height }
          });
        }

        if (rightLogoAsset && rightLogoAsset.dataUrl) {
          const rDim = getScaledDimensions(rightLogoAsset.aspect, 78, 74);
          const rightLogoId = workbook.addImage({
            base64: rightLogoAsset.dataUrl,
            extension: 'png'
          });
          sheet.addImage(rightLogoId, {
            tl: { col: 4.2, row: 0.25 },
            ext: { width: rDim.width, height: rDim.height }
          });
        }

        sheet.mergeCells('B1:D1');
        sheet.getCell('B1').value = REPORT_TITLE_TEXT;
        sheet.getCell('B1').font = { size: 14, bold: true, color: { argb: 'FF0F294A' } };
        sheet.getCell('B1').alignment = { vertical: 'middle', horizontal: 'center' };

        sheet.mergeCells('B2:D2');
        sheet.getCell('B2').value = INSTITUTION_NAME.toUpperCase();
        sheet.getCell('B2').font = { size: 10, bold: true, color: { argb: 'FF7A1420' } };
        sheet.getCell('B2').alignment = { vertical: 'middle', horizontal: 'center' };

        sheet.mergeCells('B3:D3');
        sheet.getCell('B3').value = {
          richText: [
            { text: 'Periode Laporan: ', font: { size: 10, color: { argb: 'FF334155' } } },
            { text: period, font: { size: 10.5, bold: true, color: { argb: 'FF0F294A' } } }
          ]
        };
        sheet.getCell('B3').alignment = { vertical: 'middle', horizontal: 'center' };

        if (rootLink && rootLink.startsWith('http')) {
          sheet.mergeCells('B4:D4');
          sheet.getCell('B4').value = { text: `Arsip Dokumentasi Lengkap (Google Drive): ${rootLink}`, hyperlink: rootLink };
          sheet.getCell('B4').font = { size: 10, color: { argb: 'FF1D4ED8' }, underline: true, bold: true };
          sheet.getCell('B4').alignment = { vertical: 'middle', horizontal: 'center' };
        }

        sheet.getRow(5).height = 6;
        for (let c = 1; c <= 5; c++) {
          sheet.getCell(5, c).border = { bottom: { style: 'double', color: { argb: 'FF7A1420' } } };
        }

        const headerRowIdx = 7;
        const headerRow = sheet.getRow(headerRowIdx);
        headerRow.values = ['No', 'Kategori Area', 'Sub-Area / Cakupan', 'Deskripsi Aktivitas', 'Contoh Foto (1 Sampel)'];
        headerRow.height = 28;
        const xlUniformBlackBorder = {
          top: { style: 'thin', color: { argb: 'FF000000' } },
          left: { style: 'thin', color: { argb: 'FF000000' } },
          bottom: { style: 'thin', color: { argb: 'FF000000' } },
          right: { style: 'thin', color: { argb: 'FF000000' } }
        };

        headerRow.eachCell((cell) => {
          cell.font = { bold: true, color: { argb: 'FF000000' }, size: 10.5 };
          cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFFFF' } };
          cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
          cell.border = xlUniformBlackBorder;
        });

        areasData.forEach((item, idx) => {
          const rowNumber = headerRowIdx + 1 + idx;
          const row = sheet.getRow(rowNumber);
          const subText = (item.id === 'general-cleaning' || item.editableTitle)
            ? (item.customSubText || item.subAreas.join(', '))
            : item.subAreas.join(', ');
          row.values = [
            idx + 1,
            item.category,
            subText,
            item.activity,
            item.sampleImage ? '' : '(Belum ada foto sampel)'
          ];

          row.height = item.sampleImage ? 96 : 48;

          row.eachCell((cell, colNumber) => {
            cell.alignment = {
              vertical: 'middle',
              horizontal: (colNumber === 1 || colNumber === 5) ? 'center' : 'left',
              wrapText: true
            };
            cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFFFF' } };
            cell.border = xlUniformBlackBorder;
            cell.font = {
              bold: (colNumber === 1 || colNumber === 2),
              color: { argb: 'FF000000' },
              size: 10
            };
          });

          if (item.sampleImage) {
            const imageId = workbook.addImage({
              base64: item.sampleImage,
              extension: 'jpeg'
            });
            sheet.addImage(imageId, {
              tl: { col: 4.15, row: rowNumber - 0.9 },
              ext: { width: 150, height: 110 }
            });
          }
        });

        const signStartRow = headerRowIdx + areasData.length + 2;
        sheet.getCell(`B${signStartRow}`).value = 'Mengetahui,';
        sheet.getCell(`B${signStartRow}`).font = { color: { argb: 'FF000000' } };
        sheet.getCell(`B${signStartRow}`).alignment = { horizontal: 'center' };
        sheet.getCell(`B${signStartRow + 1}`).value = 'Pimpinan / Kepala Bagian';
        sheet.getCell(`B${signStartRow + 1}`).font = { bold: true, color: { argb: 'FF000000' } };
        sheet.getCell(`B${signStartRow + 1}`).alignment = { horizontal: 'center' };
        sheet.getCell(`B${signStartRow + 5}`).value = `( ${leader} )`;
        sheet.getCell(`B${signStartRow + 5}`).font = { bold: true, color: { argb: 'FF000000' } };
        sheet.getCell(`B${signStartRow + 5}`).alignment = { horizontal: 'center' };

        sheet.getCell(`D${signStartRow}`).value = 'Dibuat oleh,';
        sheet.getCell(`D${signStartRow}`).font = { color: { argb: 'FF000000' } };
        sheet.getCell(`D${signStartRow}`).alignment = { horizontal: 'center' };
        sheet.getCell(`D${signStartRow + 1}`).value = 'CS-INKES';
        sheet.getCell(`D${signStartRow + 1}`).font = { bold: true, color: { argb: 'FF000000' } };
        sheet.getCell(`D${signStartRow + 1}`).alignment = { horizontal: 'center' };
        sheet.getCell(`D${signStartRow + 5}`).value = `( ${author} )`;
        sheet.getCell(`D${signStartRow + 5}`).font = { bold: true, color: { argb: 'FF000000' } };
        sheet.getCell(`D${signStartRow + 5}`).alignment = { horizontal: 'center' };

        const buffer = await workbook.xlsx.writeBuffer();
        saveAs(new Blob([buffer]), `Laporan_Mingguan_CS_INKES_${period.replace(/[^a-zA-Z0-9_-]+/g, '_')}.xlsx`);
        showToast('Download Excel (.xlsx) Berhasil', 'Dokumen laporan Excel formal lengkap dengan logo & foto sampel berhasil diunduh.', 'success');
      } catch (err) {
        showToast('Gagal Membuat File Excel', err.message || 'Terjadi kesalahan saat membuat berkas Excel.', 'error');
      }
    }

    // ========================================================================
    // MODUL TAB 2: SURAT PENGAJUAN LOGISTIK & ALAT KEBERSIHAN
    // ========================================================================
    const DEFAULT_LOGISTIK_ITEMS = [
      { name: 'Cairan Pembersih Lantai (Karbol / Pine)', unit: 'Jerigen (5 Liter)', qty: '4', photo: null, note: 'Stok rutin pengepelan koridor & lobi' },
      { name: 'Cairan Pembersih Kaca (Glass Cleaner)', unit: 'Jerigen (4 Liter)', qty: '2', photo: null, note: 'Pembersihan kaca lobi, ruang dosen & lab' },
      { name: 'Sabun Cuci Tangan (Hand Soap)', unit: 'Jerigen (5 Liter)', qty: '3', photo: null, note: 'Pengisian dispenser toilet dosen & mahasiswa' },
      { name: 'Pembersih Keramik & Toilet (Porstex/Sejenis)', unit: 'Botol (1 Liter)', qty: '6', photo: null, note: 'Sanitasi rutin toilet Lantai B2 s.d. Lantai 8' },
      { name: 'Plastik Sampah Hitam Ukuran Besar (90x120 cm)', unit: 'Pack', qty: '8', photo: null, note: 'Kantong tempat sampah koridor, aula & halaman' },
      { name: 'Kain Pel Lobby Duster / Refill Pel Katun', unit: 'Pcs', qty: '5', photo: null, note: 'Penggantian kain pel yang sudah aus' },
      { name: 'Sapu Ijuk / Sapu Lantai Gagang Panjang', unit: 'Pcs', qty: '4', photo: null, note: 'Operasional penyapuan area dalam & teras' },
      { name: 'Kain Lap Microfiber / Kanebo', unit: 'Pcs', qty: '6', photo: null, note: 'Dusting meja kerja dosen, TU, CBT & OSCE' }
    ];

    const QUICK_PRESET_ITEMS = [
      { name: 'Tissue Roll Toilet', unit: 'Pack', qty: '10', photo: null, note: 'Kebutuhan toilet Lantai B2 s.d. Lantai 8' },
      { name: 'Pengharum Ruangan Otomatis (Refill)', unit: 'Kaleng', qty: '6', photo: null, note: 'Ruang dosen, lobi, mushola & aula' },
      { name: 'Kamper / Kapur Barus Toilet', unit: 'Pack', qty: '10', photo: null, note: 'Pengharum & sanitasi urinal/toilet' },
      { name: 'Sikat Lantai Gagang Panjang', unit: 'Pcs', qty: '3', photo: null, note: 'Pembersihan keramik toilet & selasar' },
      { name: 'Ember Pel + Perasan (Spin Mop)', unit: 'Set', qty: '2', photo: null, note: 'Penggantian unit ember pel rusak' },
      { name: 'Pengki / Serokan Sampah Plastik', unit: 'Pcs', qty: '4', photo: null, note: 'Operasional penyapuan harian' },
      { name: 'Sarung Tangan Karet Kebersihan', unit: 'Pasang', qty: '6', photo: null, note: 'APD petugas saat sanitasi toilet & limbah' },
      { name: 'Disinfektan Cairan Semprot', unit: 'Jerigen (5 Liter)', qty: '2', note: 'Sterilisasi ruang lab, CBT & OSCE Center' }
    ];

    let logistikItems = JSON.parse(localStorage.getItem('cs_inkes_logistik_items_v2')) || JSON.parse(JSON.stringify(DEFAULT_LOGISTIK_ITEMS));

    function hasAnyLogistikPhoto() {
      return logistikItems.some(it => Boolean(it && it.photo));
    }

    function switchMainTab(tabName) {
      const isLaporan = tabName === 'laporan';
      document.getElementById('tabPanelLaporan').classList.toggle('hidden', !isLaporan);
      document.getElementById('tabPanelLogistik').classList.toggle('hidden', isLaporan);

      document.getElementById('headerActionsLaporan').classList.toggle('hidden', !isLaporan);
      document.getElementById('headerActionsLogistik').classList.toggle('hidden', isLaporan);

      const btnLap = document.getElementById('tabBtnLaporan');
      const btnLog = document.getElementById('tabBtnLogistik');

      if (isLaporan) {
        btnLap.className = 'py-2.5 px-4 text-xs sm:text-sm font-bold border-b-2 border-[#D49B1A] text-[#F5C84C] flex items-center gap-2 whitespace-nowrap transition';
        btnLog.className = 'py-2.5 px-4 text-xs sm:text-sm font-semibold border-b-2 border-transparent text-slate-300 hover:text-white flex items-center gap-2 whitespace-nowrap transition';
      } else {
        btnLog.className = 'py-2.5 px-4 text-xs sm:text-sm font-bold border-b-2 border-[#D49B1A] text-[#F5C84C] flex items-center gap-2 whitespace-nowrap transition';
        btnLap.className = 'py-2.5 px-4 text-xs sm:text-sm font-semibold border-b-2 border-transparent text-slate-300 hover:text-white flex items-center gap-2 whitespace-nowrap transition';
        renderLogistikPreview();
      }
      localStorage.setItem('cs_inkes_active_tab', tabName);
      lucide.createIcons();
    }

    function loadLogistikState() {
      const savedMeta = JSON.parse(localStorage.getItem('cs_inkes_logistik_meta_v1') || '{}');
      if (savedMeta.dateText) document.getElementById('logDateText').value = savedMeta.dateText;
      if (savedMeta.nomor) document.getElementById('logNomor').value = savedMeta.nomor;
      if (savedMeta.lampiran) document.getElementById('logLampiran').value = savedMeta.lampiran;
      if (savedMeta.perihal) document.getElementById('logPerihal').value = savedMeta.perihal;
      if (savedMeta.tujuan) document.getElementById('logTujuan').value = savedMeta.tujuan;
      if (savedMeta.pemohon) document.getElementById('logPemohon').value = savedMeta.pemohon;
      if (typeof savedMeta.pemeriksa === 'string') document.getElementById('logPemeriksa').value = savedMeta.pemeriksa;
      if (typeof savedMeta.pimpinan === 'string') document.getElementById('logPimpinan').value = savedMeta.pimpinan;
      if (savedMeta.pembuka) document.getElementById('logPembuka').value = savedMeta.pembuka;
    }

    function saveLogistikState() {
      const meta = {
        dateText: document.getElementById('logDateText').value,
        nomor: document.getElementById('logNomor').value,
        lampiran: document.getElementById('logLampiran').value,
        perihal: document.getElementById('logPerihal').value,
        tujuan: document.getElementById('logTujuan').value,
        pemohon: document.getElementById('logPemohon').value,
        pemeriksa: document.getElementById('logPemeriksa').value,
        pimpinan: document.getElementById('logPimpinan').value,
        pembuka: document.getElementById('logPembuka').value
      };
      try {
        localStorage.setItem('cs_inkes_logistik_meta_v1', JSON.stringify(meta));
        localStorage.setItem('cs_inkes_logistik_items_v2', JSON.stringify(logistikItems));
      } catch (_) {}
    }

    function renderQuickPresets() {
      const box = document.getElementById('quickPresetContainer');
      if (!box) return;
      box.innerHTML = QUICK_PRESET_ITEMS.map((item, idx) => `
        <button type="button" onclick="addPresetLogistik(${idx})" class="bg-white hover:bg-[#0F294A] hover:text-white text-[#0F294A] border border-slate-300 text-[11px] font-semibold px-2.5 py-1 rounded-md transition flex items-center gap-1">
          <span>+</span> ${item.name}
        </button>
      `).join('');
    }

    function addPresetLogistik(presetIdx) {
      const preset = QUICK_PRESET_ITEMS[presetIdx];
      if (!preset) return;
      logistikItems.push({ ...preset, photo: null });
      saveLogistikState();
      renderLogistikTable();
      renderLogistikPreview();
      showToast('Item Ditambahkan', `"${preset.name}" berhasil ditambahkan ke daftar pengajuan.`, 'success');
    }

    function addLogistikRow() {
      logistikItems.push({ name: '', unit: 'Pcs', qty: '1', photo: null, note: '' });
      saveLogistikState();
      renderLogistikTable();
      renderLogistikPreview();
    }

    function removeLogistikRow(idx) {
      logistikItems.splice(idx, 1);
      saveLogistikState();
      renderLogistikTable();
      renderLogistikPreview();
    }

    function updateLogistikItem(idx, key, val) {
      if (!logistikItems[idx]) return;
      logistikItems[idx][key] = val;
      saveLogistikState();
      renderLogistikPreview();
    }

    async function handleLogistikItemPhoto(idx, event) {
      const file = event.target.files && event.target.files[0];
      event.target.value = '';
      if (!file || !logistikItems[idx]) return;
      try {
        const { dataUrl } = await compressAndAnalyzePhoto(file, 600, 0.78);
        logistikItems[idx].photo = dataUrl;
        saveLogistikState();
        renderLogistikTable();
        renderLogistikPreview();
        showToast('Foto Barang Terpasang', `Foto referensi untuk "${logistikItems[idx].name || 'barang'}" berhasil ditambahkan.`, 'success');
      } catch (err) {
        showToast('Gagal Memuat Foto Barang', err.message || 'Berkas gambar tidak dapat diproses.', 'error');
      }
    }

    function removeLogistikItemPhoto(idx) {
      if (!logistikItems[idx]) return;
      logistikItems[idx].photo = null;
      saveLogistikState();
      renderLogistikTable();
      renderLogistikPreview();
      showToast('Foto Barang Dihapus', 'Foto referensi barang pada baris ini telah dihapus.', 'warning');
    }

    function resetLogistikItems() {
      if (confirm('Kembalikan daftar barang pengajuan ke 8 item standar awal?')) {
        logistikItems = JSON.parse(JSON.stringify(DEFAULT_LOGISTIK_ITEMS));
        saveLogistikState();
        renderLogistikTable();
        renderLogistikPreview();
        showToast('Daftar Barang Direset', 'Daftar barang pengajuan dikembalikan ke rincian standar.', 'success');
      }
    }

    function renderLogistikTable() {
      const tbody = document.getElementById('logistikItemsBody');
      if (!tbody) return;
      tbody.innerHTML = '';

      if (!logistikItems.length) {
        tbody.innerHTML = `<tr><td colspan="7" class="py-6 text-center text-slate-400 italic">Belum ada barang yang diajukan. Klik "+ Tambah Baris Barang" atau pilih item cepat di atas.</td></tr>`;
        return;
      }

      logistikItems.forEach((item, idx) => {
        const tr = document.createElement('tr');
        tr.className = idx % 2 === 1 ? 'bg-slate-50/70' : 'bg-white';
        tr.innerHTML = `
          <td class="py-2 px-2 text-center font-bold text-[#0F294A] border-r border-slate-200">${idx + 1}</td>
          <td class="py-1.5 px-2 border-r border-slate-200">
            <input type="text" value="${(item.name || '').replace(/"/g, '&quot;')}" placeholder="Nama barang / alat kebersihan..." oninput="updateLogistikItem(${idx}, 'name', this.value)" class="w-full text-xs border border-slate-200 rounded px-2 py-1 focus:border-[#0F294A] focus:outline-none" />
          </td>
          <td class="py-1.5 px-2 border-r border-slate-200">
            <input type="text" value="${(item.unit || '').replace(/"/g, '&quot;')}" placeholder="Pcs / Pack / Jerigen" oninput="updateLogistikItem(${idx}, 'unit', this.value)" class="w-full text-xs text-center border border-slate-200 rounded px-2 py-1 focus:border-[#0F294A] focus:outline-none" />
          </td>
          <td class="py-1.5 px-2 border-r border-slate-200">
            <input type="text" value="${(item.qty || '').replace(/"/g, '&quot;')}" placeholder="0" oninput="updateLogistikItem(${idx}, 'qty', this.value)" class="w-full text-xs text-center font-bold text-[#0F294A] border border-slate-200 rounded px-2 py-1 focus:border-[#0F294A] focus:outline-none" />
          </td>
          <td class="py-1.5 px-2 text-center border-r border-slate-200">
            ${item.photo
              ? `<div class="inline-flex items-center gap-1">
                   <img src="${item.photo}" alt="Foto barang" class="w-9 h-9 object-cover rounded border border-slate-300" />
                   <button type="button" onclick="removeLogistikItemPhoto(${idx})" title="Hapus foto" class="text-red-600 hover:bg-red-50 p-1 rounded transition">
                     <i data-lucide="x" class="w-3.5 h-3.5"></i>
                   </button>
                 </div>`
              : `<label class="cursor-pointer inline-flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-[#0F294A] border border-slate-300 text-[11px] font-semibold px-2 py-1 rounded transition">
                   <i data-lucide="image-plus" class="w-3.5 h-3.5 text-[#7A1420]"></i> Foto
                   <input type="file" accept="image/*" class="hidden" onchange="handleLogistikItemPhoto(${idx}, event)" />
                 </label>`
            }
          </td>
          <td class="py-1.5 px-2 border-r border-slate-200">
            <input type="text" value="${(item.note || '').replace(/"/g, '&quot;')}" placeholder="Keterangan peruntukan..." oninput="updateLogistikItem(${idx}, 'note', this.value)" class="w-full text-xs border border-slate-200 rounded px-2 py-1 focus:border-[#0F294A] focus:outline-none" />
          </td>
          <td class="py-1.5 px-2 text-center">
            <button type="button" onclick="removeLogistikRow(${idx})" title="Hapus baris" class="text-red-600 hover:bg-red-50 p-1 rounded transition">
              <i data-lucide="trash-2" class="w-3.5 h-3.5 mx-auto"></i>
            </button>
          </td>
        `;
        tbody.appendChild(tr);
      });
      lucide.createIcons();
    }

    function getLogistikFormValues() {
      const pemeriksaRaw = document.getElementById('logPemeriksa').value.trim();
      const pimpinanRaw = document.getElementById('logPimpinan').value.trim();
      return {
        dateText: document.getElementById('logDateText').value.trim() || 'Tangerang Selatan, ............................',
        nomor: document.getElementById('logNomor').value.trim() || '-',
        lampiran: document.getElementById('logLampiran').value.trim() || '-',
        perihal: document.getElementById('logPerihal').value.trim() || '-',
        tujuan: document.getElementById('logTujuan').value.trim() || 'Kepala Bagian Sarana & Prasarana / Keuangan',
        pemohon: document.getElementById('logPemohon').value.trim() || 'Khusnul Adim',
        pemeriksa: pemeriksaRaw || '....................................',
        pimpinan: pimpinanRaw || '....................................',
        pembuka: document.getElementById('logPembuka').value.trim()
      };
    }

    function renderLogistikPreview() {
      const previewEl = document.getElementById('logistikPaperPreview');
      if (!previewEl) return;

      const v = getLogistikFormValues();
      const leftSrc = leftLogoPngDataUrl || './LOGO INKES PNG.png';
      const rightSrc = rightLogoPngDataUrl || '';
      const showPhotoCol = hasAnyLogistikPhoto();

      const headerColsHtml = showPhotoCol
        ? `<th class="border-x border-slate-300 py-2 px-2 text-center w-10">No</th>
           <th class="border-x border-slate-300 py-2 px-2.5 text-center">Nama Barang / Logistik</th>
           <th class="border-x border-slate-300 py-2 px-2 text-center w-24">Satuan</th>
           <th class="border-x border-slate-300 py-2 px-2 text-center w-14">Jumlah</th>
           <th class="border-x border-slate-300 py-2 px-2 text-center w-20">Foto</th>
           <th class="border-x border-slate-300 py-2 px-2.5 text-center">Keterangan / Peruntukan</th>`
        : `<th class="border-x border-slate-300 py-2 px-2 text-center w-10">No</th>
           <th class="border-x border-slate-300 py-2 px-2.5 text-center">Nama Barang / Logistik</th>
           <th class="border-x border-slate-300 py-2 px-2 text-center w-28">Satuan</th>
           <th class="border-x border-slate-300 py-2 px-2 text-center w-16">Jumlah</th>
           <th class="border-x border-slate-300 py-2 px-2.5 text-center">Keterangan / Peruntukan</th>`;

      const rowsHtml = logistikItems.map((it, idx) => {
        const photoCellHtml = showPhotoCol
          ? `<td class="border border-black py-1.5 px-2 text-center text-black bg-white">
               ${it.photo ? `<img src="${it.photo}" alt="Foto ${it.name || ''}" class="w-12 h-10 object-cover mx-auto rounded" />` : `<span>-</span>`}
             </td>`
          : '';
        return `
          <tr class="bg-white text-black">
            <td class="border border-black py-1.5 px-2 text-center font-bold text-black">${idx + 1}</td>
            <td class="border border-black py-1.5 px-2.5 text-black">${it.name || '-'}</td>
            <td class="border border-black py-1.5 px-2 text-center text-black">${it.unit || '-'}</td>
            <td class="border border-black py-1.5 px-2 text-center font-bold text-black">${it.qty || '-'}</td>
            ${photoCellHtml}
            <td class="border border-black py-1.5 px-2.5 text-black">${it.note || '-'}</td>
          </tr>
        `;
      }).join('');

      const emptyColSpan = showPhotoCol ? 6 : 5;

      previewEl.innerHTML = `
        <!-- Kop Surat (Tetap Berwarna Institusional) -->
        <div class="flex items-center justify-between gap-3 pb-3 border-b-4 border-double border-[#7A1420]">
          <div class="w-16 h-16 flex items-center justify-center shrink-0">
            <img src="${leftSrc}" alt="Logo InKes" class="max-w-full max-h-full object-contain" />
          </div>
          <div class="text-center flex-1">
            <div class="font-extrabold text-[#0F294A] text-sm sm:text-base tracking-tight">${INSTITUTION_NAME.toUpperCase()}</div>
            <div class="font-bold text-[#7A1420] text-xs sm:text-sm">UNIT LAYANAN KEBERSIHAN &amp; PEMELIHARAAN SARPRAS (CS-INKES)</div>
            <div class="text-[11px] text-slate-600 mt-0.5">Jl. Pajajaran No. 1, Pamulang Barat, Kec. Pamulang, Kota Tangerang Selatan</div>
          </div>
          <div class="w-16 h-16 flex items-center justify-center shrink-0">
            ${rightSrc ? `<img src="${rightSrc}" alt="Logo CS-INKES" class="max-w-full max-h-full object-contain" />` : ''}
          </div>
        </div>

        <div class="text-right mt-4 mb-3 text-black">${v.dateText}</div>

        <table class="text-xs sm:text-[13px] mb-4 text-black">
          <tr><td class="w-24 py-0.5">Nomor</td><td class="w-4">:</td><td>${v.nomor}</td></tr>
          <tr><td class="py-0.5">Lampiran</td><td>:</td><td>${v.lampiran}</td></tr>
          <tr><td class="py-0.5 align-top">Perihal</td><td class="align-top">:</td><td class="font-bold text-black">${v.perihal}</td></tr>
        </table>

        <div class="mb-4 leading-snug text-black">
          <div>Kepada Yth.</div>
          <div class="font-bold text-black">${v.tujuan}</div>
          <div>${INSTITUTION_NAME}</div>
          <div>Di Tempat</div>
        </div>

        <div class="mb-1.5 text-left text-black">Dengan hormat,</div>
        <p class="text-justify indent-7 mb-4 text-black">${v.pembuka}</p>

        <!-- Tabel Barang (Garis & Teks Hitam Otomatis Seragam) -->
        <table class="w-full border-collapse text-xs mb-4 text-black">
          <thead>
            <tr class="bg-white text-black [&_th]:border [&_th]:border-black">
              ${headerColsHtml}
            </tr>
          </thead>
          <tbody>
            ${rowsHtml || `<tr><td colspan="${emptyColSpan}" class="border border-black py-4 text-center italic text-black">Daftar barang kosong</td></tr>`}
          </tbody>
        </table>

        <p class="text-justify indent-7 mb-8 text-black">
          Demikian surat permohonan pengadaan logistik dan alat kebersihan ini kami sampaikan. Besar harapan kami agar permohonan ini dapat segera diproses dan direalisasikan demi menjaga standar kebersihan serta kenyamanan seluruh sivitas akademika di lingkungan kampus. Atas perhatian, dukungan, dan kerja sama Bapak/Ibu, kami ucapkan terima kasih.
        </p>

        <!-- Tanda Tangan 3 Kolom -->
        <div class="grid grid-cols-3 gap-4 text-center text-xs pt-2 text-black">
          <div>
            <div>Pemohon,</div>
            <div class="font-bold text-black">CS-INKES</div>
            <div class="h-16"></div>
            <div class="font-bold text-black">( ${v.pemohon} )</div>
          </div>
          <div>
            <div>Diperiksa oleh,</div>
            <div class="font-bold text-black">Kepala Bagian Sarpras</div>
            <div class="h-16"></div>
            <div class="font-bold text-black">( ${v.pemeriksa} )</div>
          </div>
          <div>
            <div>Menyetujui,</div>
            <div class="font-bold text-black">Pimpinan</div>
            <div class="h-16"></div>
            <div class="font-bold text-black">( ${v.pimpinan} )</div>
          </div>
        </div>
      `;
    }

    // ========================================================================
    // EKSPOR SURAT PENGAJUAN LOGISTIK KE WORD (.docx) — A4 PORTRAIT
    // ========================================================================
    async function exportLogistikToWord() {
      try {
        if (!window.docx) {
          throw new Error('Pustaka Word (docx.js) gagal dimuat.');
        }
        const {
          Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
          WidthType, AlignmentType, BorderStyle, VerticalAlign, ImageRun,
          ShadingType, PageOrientation
        } = window.docx;

        const v = getLogistikFormValues();
        const leftLogoAsset = await getLeftLogoAsset();
        const rightLogoAsset = await getRightLogoAsset();
        const showPhotoCol = hasAnyLogistikPhoto();

        const kopBottomBorder = {
          top: { style: BorderStyle.NONE },
          bottom: { style: BorderStyle.DOUBLE, size: 18, color: '7A1420' },
          left: { style: BorderStyle.NONE },
          right: { style: BorderStyle.NONE }
        };

        const headerCells = [];
        if (leftLogoAsset && leftLogoAsset.dataUrl) {
          const leftDim = getScaledDimensions(leftLogoAsset.aspect, 70, 64);
          headerCells.push(
            new TableCell({
              width: { size: 16, type: WidthType.PERCENTAGE },
              verticalAlign: VerticalAlign.CENTER,
              borders: kopBottomBorder,
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [
                    new ImageRun({
                      data: dataUrlToUint8Array(leftLogoAsset.dataUrl),
                      transformation: { width: leftDim.width, height: leftDim.height }
                    })
                  ]
                })
              ]
            })
          );
        }

        const hasLeft = Boolean(leftLogoAsset && leftLogoAsset.dataUrl);
        const hasRight = Boolean(rightLogoAsset && rightLogoAsset.dataUrl);
        const midPct = (hasLeft && hasRight) ? 68 : ((hasLeft || hasRight) ? 84 : 100);

        headerCells.push(
          new TableCell({
            width: { size: midPct, type: WidthType.PERCENTAGE },
            verticalAlign: VerticalAlign.CENTER,
            borders: kopBottomBorder,
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 30 },
                children: [new TextRun({ text: INSTITUTION_NAME.toUpperCase(), bold: true, size: 23, color: '0F294A', font: 'Calibri' })]
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 30 },
                children: [new TextRun({ text: 'UNIT LAYANAN KEBERSIHAN & PEMELIHARAAN SARPRAS (CS-INKES)', bold: true, size: 19, color: '7A1420', font: 'Calibri' })]
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 90 },
                children: [new TextRun({ text: 'Jl. Pajajaran No. 1, Pamulang Barat, Kec. Pamulang, Kota Tangerang Selatan', size: 17, color: '475569', font: 'Calibri' })]
              })
            ]
          })
        );

        if (hasRight) {
          const rightDim = getScaledDimensions(rightLogoAsset.aspect, 70, 64);
          headerCells.push(
            new TableCell({
              width: { size: 16, type: WidthType.PERCENTAGE },
              verticalAlign: VerticalAlign.CENTER,
              borders: kopBottomBorder,
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [
                    new ImageRun({
                      data: dataUrlToUint8Array(rightLogoAsset.dataUrl),
                      transformation: { width: rightDim.width, height: rightDim.height }
                    })
                  ]
                })
              ]
            })
          );
        }

        const kopTable = new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          borders: {
            top: { style: BorderStyle.NONE },
            bottom: { style: BorderStyle.DOUBLE, size: 18, color: '7A1420' },
            left: { style: BorderStyle.NONE },
            right: { style: BorderStyle.NONE },
            insideVertical: { style: BorderStyle.NONE },
            insideHorizontal: { style: BorderStyle.NONE }
          },
          rows: [new TableRow({ children: headerCells })]
        });

        const noBorders = {
          top: { style: BorderStyle.NONE },
          bottom: { style: BorderStyle.NONE },
          left: { style: BorderStyle.NONE },
          right: { style: BorderStyle.NONE }
        };

        const metaRowsData = [
          ['Nomor', ':', v.nomor, false],
          ['Lampiran', ':', v.lampiran, false],
          ['Perihal', ':', v.perihal, true]
        ];

        const metaTable = new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          borders: { ...noBorders, insideVertical: { style: BorderStyle.NONE }, insideHorizontal: { style: BorderStyle.NONE } },
          rows: metaRowsData.map(([lbl, sep, val, isBold]) =>
            new TableRow({
              children: [
                new TableCell({
                  width: { size: 15, type: WidthType.PERCENTAGE },
                  borders: noBorders,
                  children: [new Paragraph({ spacing: { after: 20 }, children: [new TextRun({ text: lbl, size: 21, font: 'Calibri' })] })]
                }),
                new TableCell({
                  width: { size: 3, type: WidthType.PERCENTAGE },
                  borders: noBorders,
                  children: [new Paragraph({ spacing: { after: 20 }, children: [new TextRun({ text: sep, size: 21, font: 'Calibri' })] })]
                }),
                new TableCell({
                  width: { size: 82, type: WidthType.PERCENTAGE },
                  borders: noBorders,
                  children: [new Paragraph({ spacing: { after: 20 }, children: [new TextRun({ text: val, bold: isBold, color: isBold ? '0F294A' : '1E293B', size: 21, font: 'Calibri' })] })]
                })
              ]
            })
          )
        });

        // Tabel Barang (Header Polosan Putih)
        const colWidths = showPhotoCol ? [6, 30, 16, 10, 13, 25] : [7, 35, 18, 11, 29];
        const headers = showPhotoCol
          ? ['No', 'Nama Barang / Logistik', 'Satuan', 'Jumlah', 'Foto', 'Keterangan / Peruntukan']
          : ['No', 'Nama Barang / Logistik', 'Satuan', 'Jumlah', 'Keterangan / Peruntukan'];

        const logUniformBlackBorder = {
          top: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
          bottom: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
          left: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
          right: { style: BorderStyle.SINGLE, size: 6, color: '000000' }
        };

        const tableHeaderRow = new TableRow({
          tableHeader: true,
          children: headers.map((text, idx) =>
            new TableCell({
              width: { size: colWidths[idx], type: WidthType.PERCENTAGE },
              verticalAlign: VerticalAlign.CENTER,
              shading: { fill: 'FFFFFF', type: ShadingType.CLEAR, color: 'auto' },
              borders: logUniformBlackBorder,
              margins: { top: 90, bottom: 90, left: 80, right: 80 },
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text, bold: true, color: '000000', size: 19, font: 'Calibri' })]
                })
              ]
            })
          )
        });

        const itemRows = logistikItems.map((it, idx) => {
          const rowBg = 'FFFFFF';
          if (!showPhotoCol) {
            const vals = [String(idx + 1), it.name || '-', it.unit || '-', it.qty || '-', it.note || '-'];
            return new TableRow({
              cantSplit: true,
              children: vals.map((val, cIdx) =>
                new TableCell({
                  width: { size: colWidths[cIdx], type: WidthType.PERCENTAGE },
                  verticalAlign: VerticalAlign.CENTER,
                  shading: { fill: rowBg, type: ShadingType.CLEAR, color: 'auto' },
                  borders: logUniformBlackBorder,
                  margins: { top: 70, bottom: 70, left: 80, right: 80 },
                  children: [
                    new Paragraph({
                      alignment: (cIdx === 0 || cIdx === 2 || cIdx === 3) ? AlignmentType.CENTER : AlignmentType.LEFT,
                      children: [
                        new TextRun({
                          text: val,
                          bold: (cIdx === 0 || cIdx === 3),
                          color: '000000',
                          size: 19,
                          font: 'Calibri'
                        })
                      ]
                    })
                  ]
                })
              )
            });
          }

          const photoParagraph = it.photo
            ? new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new ImageRun({
                    data: dataUrlToUint8Array(it.photo),
                    transformation: { width: 52, height: 42 }
                  })
                ]
              })
            : new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [new TextRun({ text: '-', size: 19, color: '000000', font: 'Calibri' })]
              });

          return new TableRow({
            cantSplit: true,
            children: [
              new TableCell({
                width: { size: colWidths[0], type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.CENTER,
                shading: { fill: rowBg, type: ShadingType.CLEAR, color: 'auto' },
                borders: logUniformBlackBorder,
                margins: { top: 70, bottom: 70, left: 60, right: 60 },
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: String(idx + 1), bold: true, color: '000000', size: 19, font: 'Calibri' })] })]
              }),
              new TableCell({
                width: { size: colWidths[1], type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.CENTER,
                shading: { fill: rowBg, type: ShadingType.CLEAR, color: 'auto' },
                borders: logUniformBlackBorder,
                margins: { top: 70, bottom: 70, left: 80, right: 80 },
                children: [new Paragraph({ alignment: AlignmentType.LEFT, children: [new TextRun({ text: it.name || '-', color: '000000', size: 19, font: 'Calibri' })] })]
              }),
              new TableCell({
                width: { size: colWidths[2], type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.CENTER,
                shading: { fill: rowBg, type: ShadingType.CLEAR, color: 'auto' },
                borders: logUniformBlackBorder,
                margins: { top: 70, bottom: 70, left: 60, right: 60 },
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: it.unit || '-', color: '000000', size: 19, font: 'Calibri' })] })]
              }),
              new TableCell({
                width: { size: colWidths[3], type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.CENTER,
                shading: { fill: rowBg, type: ShadingType.CLEAR, color: 'auto' },
                borders: logUniformBlackBorder,
                margins: { top: 70, bottom: 70, left: 60, right: 60 },
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: it.qty || '-', bold: true, color: '000000', size: 19, font: 'Calibri' })] })]
              }),
              new TableCell({
                width: { size: colWidths[4], type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.CENTER,
                shading: { fill: rowBg, type: ShadingType.CLEAR, color: 'auto' },
                borders: logUniformBlackBorder,
                margins: { top: 60, bottom: 60, left: 50, right: 50 },
                children: [photoParagraph]
              }),
              new TableCell({
                width: { size: colWidths[5], type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.CENTER,
                shading: { fill: rowBg, type: ShadingType.CLEAR, color: 'auto' },
                borders: logUniformBlackBorder,
                margins: { top: 70, bottom: 70, left: 80, right: 80 },
                children: [new Paragraph({ alignment: AlignmentType.LEFT, children: [new TextRun({ text: it.note || '-', color: '000000', size: 19, font: 'Calibri' })] })]
              })
            ]
          });
        });

        const itemsTable = new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          borders: {
            top: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
            bottom: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
            left: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
            right: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
            insideHorizontal: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
            insideVertical: { style: BorderStyle.SINGLE, size: 6, color: '000000' }
          },
          rows: [tableHeaderRow, ...itemRows]
        });

        // Blok Tanda Tangan 3 Kolom
        const signBlocks = [
          ['Pemohon,', 'CS-INKES', `( ${v.pemohon} )`],
          ['Diperiksa oleh,', 'Kepala Bagian Sarpras', `( ${v.pemeriksa} )`],
          ['Menyetujui,', 'Pimpinan', `( ${v.pimpinan} )`]
        ];

        const signTable = new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          borders: { ...noBorders, insideVertical: { style: BorderStyle.NONE }, insideHorizontal: { style: BorderStyle.NONE } },
          rows: [
            new TableRow({
              cantSplit: true,
              children: signBlocks.map(([topLbl, roleLbl, nameLbl]) =>
                new TableCell({
                  width: { size: 33.33, type: WidthType.PERCENTAGE },
                  borders: noBorders,
                  children: [
                    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: topLbl, size: 20, color: '000000', font: 'Calibri' })] }),
                    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 680 }, children: [new TextRun({ text: roleLbl, bold: true, size: 20, color: '000000', font: 'Calibri' })] }),
                    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: nameLbl, bold: true, size: 20, color: '000000', font: 'Calibri' })] })
                  ]
                })
              )
            })
          ]
        });

        const doc = new Document({
          sections: [
            {
              properties: {
                page: {
                  size: { orientation: PageOrientation.PORTRAIT },
                  margin: { top: 960, bottom: 960, left: 1080, right: 1080 }
                }
              },
              children: [
                kopTable,
                new Paragraph({
                  alignment: AlignmentType.RIGHT,
                  spacing: { before: 180, after: 120 },
                  children: [new TextRun({ text: v.dateText, size: 21, color: '000000', font: 'Calibri' })]
                }),
                metaTable,
                new Paragraph({
                  spacing: { before: 180, after: 30 },
                  children: [new TextRun({ text: 'Kepada Yth.', size: 21, color: '000000', font: 'Calibri' })]
                }),
                new Paragraph({
                  spacing: { after: 30 },
                  children: [new TextRun({ text: v.tujuan, bold: true, size: 21, color: '000000', font: 'Calibri' })]
                }),
                new Paragraph({
                  spacing: { after: 30 },
                  children: [new TextRun({ text: INSTITUTION_NAME, size: 21, color: '000000', font: 'Calibri' })]
                }),
                new Paragraph({
                  spacing: { after: 180 },
                  children: [new TextRun({ text: 'Di Tempat', size: 21, color: '000000', font: 'Calibri' })]
                }),
                new Paragraph({
                  alignment: AlignmentType.LEFT,
                  spacing: { after: 80 },
                  children: [new TextRun({ text: 'Dengan hormat,', size: 21, color: '000000', font: 'Calibri' })]
                }),
                new Paragraph({
                  alignment: AlignmentType.JUSTIFIED,
                  indent: { firstLine: 450 },
                  spacing: { after: 160, line: 276 },
                  children: [new TextRun({ text: v.pembuka, size: 21, color: '000000', font: 'Calibri' })]
                }),
                itemsTable,
                new Paragraph({
                  alignment: AlignmentType.JUSTIFIED,
                  indent: { firstLine: 450 },
                  spacing: { before: 180, after: 280, line: 276 },
                  children: [
                    new TextRun({
                      text: 'Demikian surat permohonan pengadaan logistik dan alat kebersihan ini kami sampaikan. Besar harapan kami agar permohonan ini dapat segera diproses dan direalisasikan demi menjaga standar kebersihan serta kenyamanan seluruh sivitas akademika di lingkungan kampus. Atas perhatian, dukungan, dan kerja sama Bapak/Ibu, kami ucapkan terima kasih.',
                      size: 21,
                      color: '000000',
                      font: 'Calibri'
                    })
                  ]
                }),
                signTable
              ]
            }
          ]
        });

        const blob = await Packer.toBlob(doc);
        const safeNo = v.nomor.replace(/[\/:*?"<>|]/g, '_');
        saveAs(blob, `Surat_Pengajuan_Logistik_${safeNo}.docx`);
        showToast('Download Surat Word (.docx) Berhasil', 'Surat pengajuan logistik resmi berhasil diunduh dalam format Word.', 'success');
      } catch (err) {
        showToast('Gagal Membuat Surat Word', err.message || 'Terjadi kesalahan saat menyusun file Word.', 'error');
      }
    }

    // ========================================================================
    // EKSPOR SURAT PENGAJUAN LOGISTIK KE PDF — A4 PORTRAIT
    // ========================================================================
    async function exportLogistikToPDF() {
      try {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

        const v = getLogistikFormValues();
        const leftLogoAsset = await getLeftLogoAsset();
        const rightLogoAsset = await getRightLogoAsset();
        const showPhotoCol = hasAnyLogistikPhoto();

        if (leftLogoAsset && leftLogoAsset.dataUrl) {
          const lDim = getScaledDimensions(leftLogoAsset.aspect, 20, 18);
          const lx = 18 + (20 - lDim.width) / 2;
          const ly = 11 + (18 - lDim.height) / 2;
          doc.addImage(leftLogoAsset.dataUrl, 'PNG', lx, ly, lDim.width, lDim.height);
        }
        if (rightLogoAsset && rightLogoAsset.dataUrl) {
          const rDim = getScaledDimensions(rightLogoAsset.aspect, 20, 18);
          const rx = 172 + (20 - rDim.width) / 2;
          const ry = 11 + (18 - rDim.height) / 2;
          doc.addImage(rightLogoAsset.dataUrl, 'PNG', rx, ry, rDim.width, rDim.height);
        }

        const centerX = 105;
        doc.setFontSize(11.5);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(15, 41, 74);
        doc.text(INSTITUTION_NAME.toUpperCase(), centerX, 16, { align: 'center' });

        doc.setFontSize(9.5);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(122, 20, 32);
        doc.text('UNIT LAYANAN KEBERSIHAN & PEMELIHARAAN SARPRAS (CS-INKES)', centerX, 21, { align: 'center' });

        doc.setFontSize(8);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(71, 85, 105);
        doc.text('Jl. Pajajaran No. 1, Pamulang Barat, Kec. Pamulang, Kota Tangerang Selatan', centerX, 25.5, { align: 'center' });

        doc.setDrawColor(122, 20, 32);
        doc.setLineWidth(0.8);
        doc.line(18, 30, 192, 30);
        doc.setDrawColor(212, 155, 26);
        doc.setLineWidth(0.4);
        doc.line(18, 31.2, 192, 31.2);

        doc.setFontSize(9.5);
        doc.setTextColor(0, 0, 0);
        doc.text(v.dateText, 192, 38, { align: 'right' });

        let y = 45;
        doc.text('Nomor', 18, y); doc.text(':', 40, y); doc.text(v.nomor, 43, y);
        y += 5;
        doc.text('Lampiran', 18, y); doc.text(':', 40, y); doc.text(v.lampiran, 43, y);
        y += 5;
        doc.text('Perihal', 18, y); doc.text(':', 40, y);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(0, 0, 0);
        const perihalLines = doc.splitTextToSize(v.perihal, 149);
        doc.text(perihalLines, 43, y);
        y += perihalLines.length * 4.5 + 4;

        doc.setFont('helvetica', 'normal');
        doc.setTextColor(0, 0, 0);
        doc.text('Kepada Yth.', 18, y); y += 4.5;
        doc.setFont('helvetica', 'bold');
        doc.text(v.tujuan, 18, y); y += 4.5;
        doc.setFont('helvetica', 'normal');
        doc.text(INSTITUTION_NAME, 18, y); y += 4.5;
        doc.text('Di Tempat', 18, y); y += 8;

        doc.text('Dengan hormat,', 18, y); y += 5.5;
        const openLines = doc.splitTextToSize(v.pembuka, 174);
        doc.text(openLines, 18, y);
        y += openLines.length * 4.5 + 3;

        const headCols = showPhotoCol
          ? [['No', 'Nama Barang / Logistik', 'Satuan', 'Jumlah', 'Foto', 'Keterangan / Peruntukan']]
          : [['No', 'Nama Barang / Logistik', 'Satuan', 'Jumlah', 'Keterangan / Peruntukan']];

        const bodyRows = logistikItems.map((it, idx) => showPhotoCol
          ? [idx + 1, it.name || '-', it.unit || '-', it.qty || '-', '', it.note || '-']
          : [idx + 1, it.name || '-', it.unit || '-', it.qty || '-', it.note || '-']
        );

        const colStyles = showPhotoCol
          ? {
              0: { cellWidth: 10, halign: 'center', fontStyle: 'bold', textColor: [0, 0, 0] },
              1: { cellWidth: 53, textColor: [0, 0, 0] },
              2: { cellWidth: 26, halign: 'center', textColor: [0, 0, 0] },
              3: { cellWidth: 16, halign: 'center', fontStyle: 'bold', textColor: [0, 0, 0] },
              4: { cellWidth: 21, minCellHeight: 15, halign: 'center', textColor: [0, 0, 0] },
              5: { cellWidth: 48, textColor: [0, 0, 0] }
            }
          : {
              0: { cellWidth: 11, halign: 'center', fontStyle: 'bold', textColor: [0, 0, 0] },
              1: { cellWidth: 62, textColor: [0, 0, 0] },
              2: { cellWidth: 30, halign: 'center', textColor: [0, 0, 0] },
              3: { cellWidth: 18, halign: 'center', fontStyle: 'bold', textColor: [0, 0, 0] },
              4: { cellWidth: 53, textColor: [0, 0, 0] }
            };

        doc.autoTable({
          startY: y,
          margin: { left: 18, right: 18 },
          head: headCols,
          body: bodyRows,
          theme: 'grid',
          styles: { fontSize: 8.5, cellPadding: 2.6, valign: 'middle', textColor: [0, 0, 0], lineColor: [0, 0, 0], lineWidth: 0.25 },
          headStyles: { fillColor: [255, 255, 255], textColor: [0, 0, 0], fontStyle: 'bold', halign: 'center', lineColor: [0, 0, 0], lineWidth: 0.25 },
          bodyStyles: { fillColor: [255, 255, 255], textColor: [0, 0, 0], lineColor: [0, 0, 0], lineWidth: 0.25 },
          columnStyles: colStyles,
          didDrawCell: function (data) {
            if (showPhotoCol && data.section === 'body' && data.column.index === 4) {
              const rowItem = logistikItems[data.row.index];
              if (rowItem && rowItem.photo) {
                const iw = 14;
                const ih = 11;
                const ix = data.cell.x + (data.cell.width - iw) / 2;
                const iy = data.cell.y + (data.cell.height - ih) / 2;
                doc.addImage(rowItem.photo, 'JPEG', ix, iy, iw, ih);
              }
            }
          }
        });

        let finalY = doc.lastAutoTable.finalY + 7;
        const closeText = 'Demikian surat permohonan pengadaan logistik dan alat kebersihan ini kami sampaikan. Besar harapan kami agar permohonan ini dapat segera diproses dan direalisasikan demi menjaga standar kebersihan serta kenyamanan seluruh sivitas akademika di lingkungan kampus. Atas perhatian, dukungan, dan kerja sama Bapak/Ibu, kami ucapkan terima kasih.';
        const closeLines = doc.splitTextToSize(closeText, 174);

        if (finalY + closeLines.length * 4.5 + 36 > 282) {
          doc.addPage();
          finalY = 20;
        }

        doc.setFontSize(9.5);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(0, 0, 0);
        doc.text(closeLines, 18, finalY);
        finalY += closeLines.length * 4.5 + 9;

        const colCenters = [46, 105, 164];
        const signCols = [
          ['Pemohon,', 'CS-INKES', `( ${v.pemohon} )`],
          ['Diperiksa oleh,', 'Kepala Bagian Sarpras', `( ${v.pemeriksa} )`],
          ['Menyetujui,', 'Pimpinan', `( ${v.pimpinan} )`]
        ];

        signCols.forEach(([topLbl, roleLbl, nameLbl], i) => {
          const cx = colCenters[i];
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(0, 0, 0);
          doc.text(topLbl, cx, finalY, { align: 'center' });
          doc.setFont('helvetica', 'bold');
          doc.text(roleLbl, cx, finalY + 4.5, { align: 'center' });
          doc.text(nameLbl, cx, finalY + 22, { align: 'center' });
        });

        const safeNo = v.nomor.replace(/[\/:*?"<>|]/g, '_');
        doc.save(`Surat_Pengajuan_Logistik_${safeNo}.pdf`);
        showToast('Download Surat PDF Berhasil', 'Surat pengajuan logistik resmi berhasil diunduh dalam format PDF.', 'success');
      } catch (err) {
        showToast('Gagal Membuat Surat PDF', err.message || 'Terjadi kesalahan saat menyusun berkas PDF.', 'error');
      }
    }

    loadDriveConfig();
    syncScheduleFromDateInput(true);
    renderAreas();
    loadLogistikState();
    renderQuickPresets();
    renderLogistikTable();
    renderLogistikPreview();
    initRepositoryLogo().then(() => renderLogistikPreview());
    const savedTab = localStorage.getItem('cs_inkes_active_tab');
    if (savedTab === 'logistik') switchMainTab('logistik');
  </script>
</body>
</html>



