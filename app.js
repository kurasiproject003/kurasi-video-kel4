import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  getFirestore,
  collection,
  addDoc,
  deleteDoc,
  doc,
  setDoc,
  getDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAES3d8CcmKH9XhOnouHAHKeLYL6z1IDXM",
  authDomain: "portal-kurasi-kel4.firebaseapp.com",
  projectId: "portal-kurasi-kel4",
  storageBucket: "portal-kurasi-kel4.firebasestorage.app",
  messagingSenderId: "619987412204",
  appId: "1:619987412204:web:1cfcfbec9ba292f80831c9"
};

// Video profil portal Kelompok 4
const PROFILE_VIDEO_SRC = "./videoupdate.mp4";

// SVG Tool Icons
const SVG_ICONS = {
  user: `<svg class="ic-tool" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="4"/></svg>`,
  check: `<svg class="ic-tool ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  play: `<svg class="ic-tool ic-sm" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
  summary: `<svg class="ic-tool ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>`,
  terms: `<svg class="ic-tool ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  share: `<svg class="ic-tool ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
  copy: `<svg class="ic-tool ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  square: `<svg class="ic-tool ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/></svg>`,
  external: `<svg class="ic-tool ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  sun: `<svg class="ic-tool ic-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`,
  moon: `<svg class="ic-tool ic-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  book: `<svg class="ic-tool ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`
};

// Alias kata kunci pencarian fleksibel per mata kuliah
const COURSE_ALIASES = {
  "Dasar Teknik Elektro": ["dte", "elektro", "listrik", "ohm", "kirchhoff", "resistor", "rangkaian"],
  "Kalkulus Dasar": ["kalkulus", "limit", "turunan", "diferensial", "mutlak", "pertidaksamaan"],
  "Fisika": ["fisika", "vektor", "coulomb", "gauss", "elektrostatis", "fluks"],
  "Aljabar Linear": ["aljabar", "matriks", "spl", "gauss", "jordan", "transpos"],
  "Kimia": ["kimia", "baterai", "redoks", "volta", "atom", "elektron", "elektrolisis"],
  "Pemrograman Dasar": ["pemrograman", "python", "coding", "koding", "algoritma", "flowchart", "loop"],
  "Basic English for International Communication (BEIC)": ["inggris", "english", "beic", "basic english", "presentasi", "tense"],
  "Bahasa Indonesia": ["indo", "indonesia", "bahasa", "eyd", "ejaan", "kalimat efektif", "paragraf"],
  "Pendidikan Kewarganegaraan (PKn)": ["pkn", "ppkn", "kewarganegaraan", "uud", "konstitusi", "identitas nasional"]
};

const baseModulesData = (typeof TOPIK_PEMBELAJARAN !== "undefined" && Array.isArray(TOPIK_PEMBELAJARAN))
  ? TOPIK_PEMBELAJARAN
  : [];

// State
let customModules = JSON.parse(localStorage.getItem("hcdt_custom_videos") || "[]");
let studiedIds = JSON.parse(localStorage.getItem("hcdt_studied_ids") || "[]");
let respondents = JSON.parse(localStorage.getItem("hcdt_respondents") || "[]");
let currentUser = null;
let activeCourse = "all";
let searchQuery = "";
let openPanels = {};
let focusedTopicId = null;
let visibleTopicIds = [];

function getAllModules() {
  return [...customModules, ...baseModulesData];
}

// Firebase Setup (Login Google & Video Komunitas)
let auth = null;
let db = null;
const provider = new GoogleAuthProvider();
const isFirebaseConfigured = FIREBASE_CONFIG.apiKey && !FIREBASE_CONFIG.apiKey.startsWith("GANTI_");

if (isFirebaseConfigured) {
  try {
    const app = initializeApp(FIREBASE_CONFIG);
    auth = getAuth(app);
    db = getFirestore(app);
  } catch (err) {
    console.warn("Firebase init warning:", err);
  }
}

const toastEl = document.getElementById("toast");

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2500);
}

function scrollToCardsSection() {
  setTimeout(() => {
    const target = document.getElementById("topikSectionHead");
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 90);
}

// Lite Embed Video Profil di Hero
const heroVideoSlot = document.getElementById("heroVideoSlot");
const heroVideoPoster = document.getElementById("heroVideoPoster");

function playHeroProfileVideo() {
  heroVideoSlot.innerHTML = `<video src="${PROFILE_VIDEO_SRC}" controls autoplay playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;background:#000000;"></video>`;
}

if (heroVideoPoster) {
  heroVideoPoster.addEventListener("click", playHeroProfileVideo);
  heroVideoPoster.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      playHeroProfileVideo();
    }
  });
}

function extractYouTubeId(input) {
  const clean = (input || "").trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(clean)) return clean;
  const match = clean.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
}

// Auth UI Update
const userNameLabel = document.getElementById("userNameLabel");
const userSubLabel = document.getElementById("userSubLabel");
const userAvatarBox = document.getElementById("userAvatarBox");
const googleLoginBtn = document.getElementById("googleLoginBtn");
const googleLogoutBtn = document.getElementById("googleLogoutBtn");

function updateAuthUI() {
  if (currentUser) {
    userNameLabel.textContent = currentUser.displayName || "Pengguna Google";
    userSubLabel.textContent = currentUser.email || "Akun Google terhubung";
    userAvatarBox.innerHTML = currentUser.photoURL
      ? `<img src="${currentUser.photoURL}" alt="Foto" style="width:100%;height:100%;object-fit:cover;border-radius:10px;">`
      : SVG_ICONS.check;
    googleLoginBtn.style.display = "none";
    googleLogoutBtn.style.display = "inline-block";
  } else {
    userNameLabel.textContent = isFirebaseConfigured ? "Mode Tamu (Belum Masuk Google)" : "Mode Lokal (Siap Konfigurasi Firebase)";
    userSubLabel.textContent = "Masuk dengan akun Google untuk menambah rekomendasi video";
    userAvatarBox.innerHTML = SVG_ICONS.user;
    googleLoginBtn.style.display = "inline-flex";
    googleLogoutBtn.style.display = "none";
  }
}

googleLoginBtn.addEventListener("click", async () => {
  if (!auth) {
    showToast("Isi FIREBASE_CONFIG dulu untuk login Google");
    return;
  }
  try {
    await signInWithPopup(auth, provider);
    showToast("Berhasil masuk dengan Google!");
  } catch (err) {
    showToast("Login dibatalkan atau gagal");
  }
});

googleLogoutBtn.addEventListener("click", async () => {
  if (!auth) return;
  await signOut(auth);
  showToast("Keluar dari akun Google");
});

if (auth) {
  onAuthStateChanged(auth, user => {
    currentUser = user;
    updateAuthUI();
    subscribeUserStudyData(user);
  });
}

if (db) {
  const qVideos = query(collection(db, "curated_videos"), orderBy("createdAt", "desc"));
  onSnapshot(qVideos, snapshot => {
    customModules = snapshot.docs.map(d => {
      const data = d.data();
      return {
        id: "fs-" + d.id,
        fsDocId: d.id,
        uid: data.uid || "",
        course: data.course || "Dasar Teknik Elektro",
        week: data.week || "Rekomendasi Teman",
        title: data.title || "Video Rekomendasi",
        cpmk: data.cpmk || "Rekomendasi Mahasiswa (Komunitas)",
        summary: data.summary || "",
        ytId: data.ytId,
        contributor: data.contributor || "Mahasiswa",
        isCustom: true,
        glossary: Array.isArray(data.glossary) && data.glossary.length > 0
          ? data.glossary
          : [{ term: "Kontributor", def: `Direkomendasikan oleh ${data.contributor || "Mahasiswa"}` }]
      };
    });
    updateProgress();
    renderCards();
  }, err => {
    console.warn("Firestore snapshot warning:", err);
  });
}

// Modal Tambah Video Custom
const addVideoModal = document.getElementById("addVideoModal");
document.getElementById("openAddVideoBtn").addEventListener("click", () => {
  if (isFirebaseConfigured && !currentUser) {
    showToast("Silakan Masuk dengan Google dulu!");
    return;
  }
  addVideoModal.classList.add("open");
});

document.getElementById("closeAddVideoBtn").addEventListener("click", () => {
  addVideoModal.classList.remove("open");
});

addVideoModal.addEventListener("click", e => {
  if (e.target === addVideoModal) addVideoModal.classList.remove("open");
});

document.getElementById("saveCustomVideoBtn").addEventListener("click", async () => {
  const course = document.getElementById("vidCourse").value;
  const week = document.getElementById("vidWeek").value.trim() || "Rekomendasi Teman";
  const title = document.getElementById("vidTitle").value.trim();
  const rawUrl = document.getElementById("vidUrl").value.trim();
  const summary = document.getElementById("vidSummary").value.trim();
  const rawTerm = document.getElementById("vidTerm").value.trim();

  const ytId = extractYouTubeId(rawUrl);
  if (!title || !ytId) {
    showToast("Isi judul & tautan YouTube yang valid!");
    return;
  }

  const glossary = [];
  if (rawTerm) {
    const parts = rawTerm.split(":");
    glossary.push({
      term: parts[0].trim() || "Istilah Kunci",
      def: parts.slice(1).join(":").trim() || "Catatan istilah dari kontributor."
    });
  }

  const contributorName = currentUser?.displayName || "Mahasiswa UNPAM";
  const newItem = {
    id: "custom-" + Date.now(),
    uid: currentUser?.uid || "local-user",
    course,
    week,
    title,
    cpmk: `Rekomendasi oleh ${contributorName}`,
    summary: summary || "Video rekomendasi pembelajaran yang dibagikan oleh mahasiswa.",
    ytId,
    contributor: contributorName,
    isCustom: true,
    glossary
  };

  if (db && currentUser) {
    try {
      await addDoc(collection(db, "curated_videos"), {
        uid: currentUser.uid,
        contributor: contributorName,
        course,
        week,
        title,
        cpmk: newItem.cpmk,
        summary: newItem.summary,
        ytId,
        glossary,
        createdAt: serverTimestamp()
      });
      showToast("Video tersimpan ke cloud!");
    } catch (err) {
      showToast("Gagal simpan ke cloud, cek aturan Firestore");
      return;
    }
  } else {
    customModules.unshift(newItem);
    localStorage.setItem("hcdt_custom_videos", JSON.stringify(customModules));
    showToast("Video rekomendasi ditambahkan!");
  }

  document.getElementById("vidTitle").value = "";
  document.getElementById("vidUrl").value = "";
  document.getElementById("vidSummary").value = "";
  document.getElementById("vidTerm").value = "";
  addVideoModal.classList.remove("open");
  updateProgress();
  renderCards();
});

window.deleteCustomVideo = async function(id) {
  const target = customModules.find(m => m.id === id);
  if (!target) return;

  if (db && target.fsDocId) {
    try {
      await deleteDoc(doc(db, "curated_videos", target.fsDocId));
      showToast("Video dihapus");
    } catch (err) {
      showToast("Tidak bisa menghapus video ini");
    }
  } else {
    customModules = customModules.filter(m => m.id !== id);
    localStorage.setItem("hcdt_custom_videos", JSON.stringify(customModules));
    showToast("Video dihapus");
    updateProgress();
    renderCards();
  }
};

// Share ke WhatsApp
window.shareToWhatsApp = function(id) {
  const item = getAllModules().find(m => m.id === id);
  if (!item) return;
  const portalUrl = window.location.href;
  const pengirim = item.contributor ? `\nRekomendasi: *${item.contributor}*` : "";
  const msg =
    `📚 *Portal Kurasi Video Kuliah (Kel. 4 — Teknik Elektro UNPAM)*\n` +
    `Mata Kuliah: *${item.course}* (${item.week})${pengirim}\n` +
    `Topik: *${item.title}*\n` +
    `YouTube: https://www.youtube.com/watch?v=${item.ytId}\n` +
    `Portal: ${portalUrl}`;

  const waUrl = `https://wa.me/?text=${encodeURIComponent(msg)}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");
};

// ============================================================
// JADWAL KULIAH HARI INI + DETAIL TUGAS & JADWAL BESOK / HARI LAIN
// ============================================================
const TTC_SCHEDULE_KEY = "unpam_ttc_schedule_v1";
const TTC_TASKS_KEY = "unpam_ttc_tasks_v1";
const TTC_LOCK_KEY = "unpam_ttc_locked_v1";

const TTC_HARI_BY_JS_DAY = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const TTC_ORDERED_DAYS = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];
const TTC_MATKUL_LIST = [
  "Dasar Teknik Elektro",
  "Kalkulus Dasar",
  "Fisika",
  "Aljabar Linear",
  "Kimia",
  "Pemrograman Dasar",
  "Basic English for International Communication (BEIC)",
  "Bahasa Indonesia",
  "Pendidikan Kewarganegaraan (PKn)"
];

function loadTtcSchedule() {
  try {
    const raw = JSON.parse(localStorage.getItem(TTC_SCHEDULE_KEY) || "null");
    const base = { Senin: [], Selasa: [], Rabu: [], Kamis: [], Jumat: [], Sabtu: [], Minggu: [] };
    TTC_ORDERED_DAYS.forEach(hari => {
      base[hari] = Array.isArray(raw?.[hari]) ? raw[hari] : [];
    });
    return base;
  } catch {
    return { Senin: [], Selasa: [], Rabu: [], Kamis: [], Jumat: [], Sabtu: [], Minggu: [] };
  }
}

let ttcSchedule = loadTtcSchedule();
let ttcTasks = JSON.parse(localStorage.getItem(TTC_TASKS_KEY) || "{}");
let ttcLocked = localStorage.getItem(TTC_LOCK_KEY) === null
  ? true
  : localStorage.getItem(TTC_LOCK_KEY) === "true";

let showAllSchedules = false;
let showOtherDays = false;
let selectedCourseForDetail = null;
let selectedDayForDetail = null;

function getTodayHariName() {
  return TTC_HARI_BY_JS_DAY[new Date().getDay()] || "Senin";
}

function getTomorrowHariName() {
  return TTC_HARI_BY_JS_DAY[(new Date().getDay() + 1) % 7] || "Senin";
}

let studyDataUnsub = null;
let isApplyingRemoteStudyData = false;

function normalizeScheduleObject(raw) {
  const base = { Senin: [], Selasa: [], Rabu: [], Kamis: [], Jumat: [], Sabtu: [], Minggu: [] };
  TTC_ORDERED_DAYS.forEach(hari => {
    base[hari] = Array.isArray(raw?.[hari]) ? raw[hari] : [];
  });
  return base;
}

function hasAnyScheduleOrTasks(sched, tasksObj) {
  const hasSched = TTC_ORDERED_DAYS.some(h => Array.isArray(sched?.[h]) && sched[h].length > 0);
  const hasTasks = tasksObj && typeof tasksObj === "object" &&
    Object.values(tasksObj).some(list => Array.isArray(list) && list.length > 0);
  return hasSched || hasTasks;
}

async function syncStudyDataToFirestore(user) {
  if (!db || !user || isApplyingRemoteStudyData) return;
  try {
    await setDoc(
      doc(db, "user_study_data", user.uid),
      {
        schedule: ttcSchedule,
        tasks: ttcTasks,
        locked: Boolean(ttcLocked),
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );
  } catch (err) {
    console.warn("Firestore sync study data warning:", err);
  }
}

function subscribeUserStudyData(user) {
  if (studyDataUnsub) {
    studyDataUnsub();
    studyDataUnsub = null;
  }
  if (!db || !user) return;

  const ref = doc(db, "user_study_data", user.uid);
  getDoc(ref).then(snap => {
    if (!snap.exists() && hasAnyScheduleOrTasks(ttcSchedule, ttcTasks)) {
      syncStudyDataToFirestore(user);
    }
  }).catch(() => {});

  studyDataUnsub = onSnapshot(ref, snap => {
    if (!snap.exists()) return;
    const data = snap.data() || {};
    isApplyingRemoteStudyData = true;
    try {
      if (data.schedule && typeof data.schedule === "object") {
        ttcSchedule = normalizeScheduleObject(data.schedule);
        localStorage.setItem(TTC_SCHEDULE_KEY, JSON.stringify(ttcSchedule));
      }
      if (data.tasks && typeof data.tasks === "object") {
        ttcTasks = data.tasks;
        localStorage.setItem(TTC_TASKS_KEY, JSON.stringify(ttcTasks));
      }
      if (typeof data.locked === "boolean") {
        ttcLocked = data.locked;
        localStorage.setItem(TTC_LOCK_KEY, String(ttcLocked));
      }
      renderTomorrowSection();
    } finally {
      isApplyingRemoteStudyData = false;
    }
  }, err => {
    console.warn("Firestore study snapshot warning:", err);
  });
}

function saveTtcData() {
  localStorage.setItem(TTC_SCHEDULE_KEY, JSON.stringify(ttcSchedule));
  localStorage.setItem(TTC_TASKS_KEY, JSON.stringify(ttcTasks));
  localStorage.setItem(TTC_LOCK_KEY, String(ttcLocked));
  if (currentUser && db && !isApplyingRemoteStudyData) {
    syncStudyDataToFirestore(currentUser);
  }
}

function getCourseTasks(courseName) {
  return Array.isArray(ttcTasks[courseName]) ? ttcTasks[courseName] : [];
}

function renderAllSchedulesGrid() {
  const allBox = document.getElementById("ttcAllScheduleBox");
  const toggleAllBtn = document.getElementById("ttcToggleAllBtn");
  if (!allBox) return;

  if (toggleAllBtn) {
    toggleAllBtn.textContent = showAllSchedules ? "Tutup Semua Jadwal" : "Semua Jadwal";
    toggleAllBtn.classList.toggle("active-view", showAllSchedules);
  }

  if (!showAllSchedules || !ttcLocked) {
    allBox.style.display = "none";
    return;
  }

  allBox.style.display = "grid";
  const todayHari = getTodayHariName();
  const tomorrowHari = getTomorrowHariName();

  allBox.innerHTML = TTC_ORDERED_DAYS.map(hari => {
    const items = Array.isArray(ttcSchedule[hari]) ? ttcSchedule[hari] : [];
    const isTomorrow = hari === tomorrowHari;
    const isToday = hari === todayHari;

    let tagHtml = "";
    if (isTomorrow) {
      tagHtml = `<span class="ttc-tomorrow-tag">Besok</span>`;
    } else if (isToday) {
      tagHtml = `<span class="ttc-today-tag">Hari Ini</span>`;
    }

    return `
      <div class="ttc-day-card ${isTomorrow ? "is-tomorrow" : ""}">
        <div class="ttc-day-card-head">
          <span>${hari}</span>
          ${tagHtml}
        </div>
        ${items.length === 0
          ? `<div style="font-size:12px; color:var(--text-muted);">Kosong</div>`
          : items.map(it => {
              const pending = getCourseTasks(it.course).filter(t => !t.done).length;
              return `
                <button type="button" class="ttc-day-course-btn" onclick="openCourseTaskDetail('${it.course.replace(/'/g, "\\'")}', '${hari}')">
                  <strong>${it.course}</strong>
                  ${it.jam ? `<br><small style="color:var(--text-muted);">${it.jam}</small>` : ""}
                  ${pending > 0 ? `<br><small style="color:var(--accent-text); font-weight:700;">${pending} tugas aktif</small>` : ""}
                </button>
              `;
            }).join("")}
      </div>
    `;
  }).join("");
}

function renderTaskDetailPanel() {
  const panel = document.getElementById("ttcDetailPanel");
  const titleEl = document.getElementById("ttcSelectedCourseTitle");
  const dayLabelEl = document.getElementById("ttcDetailDayLabel");
  const listEl = document.getElementById("ttcTaskItemsList");
  if (!panel) return;

  if (!selectedCourseForDetail) {
    panel.style.display = "none";
    return;
  }

  panel.style.display = "block";
  if (titleEl) titleEl.textContent = selectedCourseForDetail;
  if (dayLabelEl) {
    dayLabelEl.textContent = selectedDayForDetail
      ? `Detail & Daftar Tugas (${selectedDayForDetail})`
      : "Detail & Daftar Tugas";
  }

  const tasks = getCourseTasks(selectedCourseForDetail);
  if (!listEl) return;

  if (tasks.length === 0) {
    listEl.innerHTML = `<div style="font-size:12.5px; color:var(--text-muted);">Belum ada tugas tercatat untuk mata kuliah ini.</div>`;
    return;
  }

  listEl.innerHTML = tasks.map(t => `
    <div class="ttc-task-row">
      <div class="ttc-task-left">
        <input type="checkbox" ${t.done ? "checked" : ""} onchange="toggleTtcTask('${t.id}')" />
        <span class="${t.done ? "ttc-task-done" : ""}">
          ${t.text}${t.deadline ? ` <span class="ttc-deadline-red">(${t.deadline})</span>` : ""}
        </span>
      </div>
      <button type="button" class="ttc-btn ttc-btn-ghost" style="padding:4px 8px; font-size:11px;" onclick="deleteTtcTask('${t.id}')">Hapus</button>
    </div>
  `).join("");
}

function renderWeeklyScheduleEditor() {
  const editorEl = document.getElementById("ttcWeeklyEditor");
  if (!editorEl) return;

  editorEl.innerHTML = TTC_ORDERED_DAYS.map(hari => {
    const items = Array.isArray(ttcSchedule[hari]) ? ttcSchedule[hari] : [];
    return `
      <div class="ttc-editor-day">
        <div class="ttc-editor-day-title">${hari}</div>
        ${items.length === 0
          ? `<div style="font-size:11.5px; color:var(--text-muted); margin-bottom:6px;">Belum ada matkul</div>`
          : items.map((it, idx) => `
            <div class="ttc-editor-item">
              <span>${it.course}${it.jam ? ` <small>(${it.jam})</small>` : ""}</span>
              <button type="button" class="ttc-editor-del" onclick="removeTtcDayCourse('${hari}', ${idx})" title="Hapus">&#10005;</button>
            </div>
          `).join("")}
        <select id="ttc-sel-${hari}" style="margin-top:4px;">
          ${TTC_MATKUL_LIST.map(m => `<option value="${m}">${m}</option>`).join("")}
        </select>
        <input type="text" id="ttc-jam-${hari}" placeholder="Jam (opsional, mis. 08.00-09.40)" style="margin-top:5px;" />
        <button type="button" class="ttc-btn ttc-btn-ghost" style="width:100%; margin-top:6px;" onclick="addTtcDayCourse('${hari}')">+ Tambah ke ${hari}</button>
      </div>
    `;
  }).join("");
}

function renderTomorrowSection() {
  const todayHari = getTodayHariName();
  const tomorrowHari = getTomorrowHariName();

  const headingEl = document.getElementById("ttcHeading");
  const todayPillEl = document.getElementById("ttcTodayPill");
  const subEl = document.getElementById("ttcSubInfo");
  const todayItemsEl = document.getElementById("ttcTodayItemsContainer");
  const otherToggleBtn = document.getElementById("ttcOtherDaysToggleBtn");
  const otherBoxEl = document.getElementById("ttcOtherDaysList");
  const badgeEl = document.getElementById("ttcLockBadge");
  const editBtn = document.getElementById("ttcEditToggleBtn");
  const saveBtn = document.getElementById("ttcSaveLockBtn");
  const editorEl = document.getElementById("ttcWeeklyEditor");

  if (headingEl) headingEl.textContent = `Jadwal Kuliah (${todayHari})`;
  if (todayPillEl) todayPillEl.textContent = `Hari ini: ${todayHari} • Besok: ${tomorrowHari}`;
  if (badgeEl) {
    badgeEl.textContent = ttcLocked ? "Terkunci" : "Mode Edit";
    badgeEl.classList.toggle("editing", !ttcLocked);
  }
  if (editBtn) editBtn.textContent = ttcLocked ? "Edit Jadwal" : "Batal Edit";
  if (saveBtn) saveBtn.style.display = ttcLocked ? "none" : "inline-block";
  const inlineEditBtn = document.getElementById("ttcInlineEditBtn");
  const inlineSaveBtn = document.getElementById("ttcInlineSaveBtn");
  if (inlineEditBtn) inlineEditBtn.textContent = ttcLocked ? "Edit" : "Batal";
  if (inlineSaveBtn) inlineSaveBtn.style.display = ttcLocked ? "none" : "inline-block";
  if (editorEl) editorEl.style.display = ttcLocked ? "none" : "grid";

  const todayCourses = Array.isArray(ttcSchedule[todayHari]) ? ttcSchedule[todayHari] : [];
  if (subEl) {
    subEl.textContent = todayCourses.length > 0
      ? `Prioritas hari ini (${todayHari}): ${todayCourses.length} mata kuliah. Klik mata kuliah untuk mengelola tugas.`
      : `Tidak ada jadwal kuliah pada ${todayHari}. Cek jadwal hari lain atau klik "Edit Jadwal".`;
  }

  if (todayItemsEl) {
    todayItemsEl.innerHTML = `
      <div class="today-schedule-header">
        <span>JADWAL HARI INI (${todayHari.toUpperCase()})</span>
        <span>${todayCourses.length} Matkul</span>
      </div>
      ${todayCourses.length === 0
        ? `<div style="font-size:12px; color:var(--text-muted);">Kosong / tidak ada kuliah hari ini.</div>`
        : todayCourses.map(item => {
            const pending = getCourseTasks(item.course).filter(t => !t.done).length;
            const isSelected = selectedCourseForDetail === item.course;
            return `
              <button type="button" class="today-course-card ${isSelected ? "selected" : ""}" onclick="openCourseTaskDetail('${item.course.replace(/'/g, "\\'")}', '${todayHari}')">
                <div class="tomorrow-item-top">
                  <span>${item.course}</span>
                  <span class="tomorrow-task-count">${pending} tugas aktif</span>
                </div>
                <div class="tomorrow-item-meta">${item.jam ? `Jam: ${item.jam} &bull; ` : ""}Klik untuk detail tugas &amp; pengingat</div>
              </button>
            `;
          }).join("")}
    `;
  }

  if (otherToggleBtn) {
    otherToggleBtn.textContent = showOtherDays
      ? `Sembunyikan Jadwal (${tomorrowHari} & Hari Lain)`
      : `Jadwal ${tomorrowHari} (Besok) & Hari Lain`;
    otherToggleBtn.classList.toggle("active-view", showOtherDays);
  }

  if (otherBoxEl) {
    otherBoxEl.style.display = showOtherDays ? "grid" : "none";
    if (showOtherDays) {
      const otherDays = TTC_ORDERED_DAYS.filter(d => d !== todayHari);
      otherBoxEl.innerHTML = otherDays.map(hari => {
        const courses = Array.isArray(ttcSchedule[hari]) ? ttcSchedule[hari] : [];
        const besokTag = hari === tomorrowHari ? " (Besok)" : "";
        return `
          <div class="other-day-card">
            <div class="other-day-title">${hari}${besokTag}</div>
            ${courses.length === 0
              ? `<div style="font-size:11.5px; color:var(--text-muted);">Kosong</div>`
              : courses.map(c => {
                  const allCourseTasks = getCourseTasks(c.course);
                  const pending = allCourseTasks.filter(t => !t.done).length;
                  const isSelected = selectedCourseForDetail === c.course && selectedDayForDetail === hari;
                  const showInlineTasks = hari === "Senin" && allCourseTasks.length > 0;
                  const safeCourse = c.course.replace(/'/g, "\\'");
                  const inlineTasksHtml = showInlineTasks ? `
                    <div class="senin-task-detail-box" onclick="event.stopPropagation()">
                      ${allCourseTasks.map(t => `
                        <div class="senin-task-detail-row">
                          <label class="senin-task-check-label">
                            <input type="checkbox" ${t.done ? "checked" : ""} onchange="selectedCourseForDetail='${safeCourse}'; toggleTtcTask('${t.id}')" />
                            <span class="${t.done ? "ttc-task-done" : ""}">${t.text}${t.deadline ? ` <span class="ttc-deadline-red">(${t.deadline})</span>` : ""}</span>
                          </label>
                          <button type="button" class="ttc-btn ttc-btn-ghost" style="padding:3px 7px; font-size:10.5px;" onclick="selectedCourseForDetail='${safeCourse}'; deleteTtcTask('${t.id}')">Hapus</button>
                        </div>
                      `).join("")}
                    </div>
                  ` : "";
                  return `
                    <div class="other-day-course-btn ${isSelected ? "selected" : ""}" style="cursor:pointer;" onclick="openCourseTaskDetail('${safeCourse}', '${hari}')">
                      <strong>${c.course}</strong>${c.jam ? `<br><small style="color:var(--text-muted);">${c.jam}</small>` : ""}${pending > 0 ? `<br><small style="color:var(--accent-text); font-weight:700;">${pending} tugas aktif</small>` : ""}
                      ${inlineTasksHtml}
                    </div>
                  `;
                }).join("")}
          </div>
        `;
      }).join("");
    }
  }

  if (!ttcLocked) {
    showAllSchedules = false;
    renderWeeklyScheduleEditor();
  }
  renderAllSchedulesGrid();
  renderTaskDetailPanel();
}

window.openCourseTaskDetail = function(courseName, dayName) {
  selectedCourseForDetail = courseName;
  selectedDayForDetail = dayName || getTomorrowHariName();
  renderTomorrowSection();
};

window.toggleTtcTask = function(taskId) {
  if (!selectedCourseForDetail) return;
  ttcTasks[selectedCourseForDetail] = getCourseTasks(selectedCourseForDetail).map(t =>
    t.id === taskId ? { ...t, done: !t.done } : t
  );
  saveTtcData();
  renderTomorrowSection();
};

window.deleteTtcTask = function(taskId) {
  if (!selectedCourseForDetail) return;
  ttcTasks[selectedCourseForDetail] = getCourseTasks(selectedCourseForDetail).filter(t => t.id !== taskId);
  saveTtcData();
  renderTomorrowSection();
};

window.addTtcDayCourse = function(hari) {
  if (ttcLocked) return;
  const sel = document.getElementById(`ttc-sel-${hari}`);
  const jamEl = document.getElementById(`ttc-jam-${hari}`);
  const course = (sel?.value || "").trim();
  const jam = (jamEl?.value || "").trim();
  if (!course) return;
  ttcSchedule[hari] = [...(ttcSchedule[hari] || []), { course, jam }];
  if (jamEl) jamEl.value = "";
  localStorage.setItem(TTC_SCHEDULE_KEY, JSON.stringify(ttcSchedule));
  if (currentUser && db) syncStudyDataToFirestore(currentUser);
  renderWeeklyScheduleEditor();
  showToast(`Ditambahkan ke ${hari}. Klik Simpan & Kunci!`);
};

window.removeTtcDayCourse = function(hari, idx) {
  if (ttcLocked) return;
  ttcSchedule[hari] = (ttcSchedule[hari] || []).filter((_, i) => i !== idx);
  localStorage.setItem(TTC_SCHEDULE_KEY, JSON.stringify(ttcSchedule));
  if (currentUser && db) syncStudyDataToFirestore(currentUser);
  renderWeeklyScheduleEditor();
};

const ttcNewTaskInputEl = document.getElementById("ttcNewTaskInput");
const ttcCatChipBtns = document.querySelectorAll("#ttcCategoryChips .task-cat-chip");

function syncTtcCategoryChips() {
  if (!ttcNewTaskInputEl) return;
  const val = ttcNewTaskInputEl.value;
  ttcCatChipBtns.forEach(btn => {
    btn.classList.toggle("active", val.includes(btn.dataset.prefix.trim()));
  });
}

ttcCatChipBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    if (!ttcNewTaskInputEl) return;
    const prefix = btn.dataset.prefix;
    const trimmed = prefix.trim();
    const current = ttcNewTaskInputEl.value;
    if (current.includes(trimmed)) {
      const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      ttcNewTaskInputEl.value = current
        .replace(new RegExp(`\\s*${escaped}\\s*`, "g"), " ")
        .trim();
    } else {
      ttcNewTaskInputEl.value = prefix + current;
    }
    syncTtcCategoryChips();
    ttcNewTaskInputEl.focus();
  });
});

ttcNewTaskInputEl?.addEventListener("input", syncTtcCategoryChips);

document.getElementById("ttcAddTaskBtn")?.addEventListener("click", () => {
  if (!selectedCourseForDetail) return;
  const dlInput = document.getElementById("ttcNewTaskDeadline");
  const text = (ttcNewTaskInputEl?.value || "").trim();
  const deadline = (dlInput?.value || "").trim();
  if (!text) {
    showToast("Tulis keterangan tugas terlebih dahulu!");
    return;
  }

  const existing = getCourseTasks(selectedCourseForDetail);
  ttcTasks[selectedCourseForDetail] = [
    ...existing,
    { id: "task-" + Date.now(), text, deadline, done: false }
  ];
  if (ttcNewTaskInputEl) ttcNewTaskInputEl.value = "";
  if (dlInput) dlInput.value = "";
  syncTtcCategoryChips();
  saveTtcData();
  renderTomorrowSection();
  showToast("Tugas tersimpan!");
});

document.getElementById("ttcCloseDetailBtn")?.addEventListener("click", () => {
  selectedCourseForDetail = null;
  selectedDayForDetail = null;
  renderTomorrowSection();
});

function buildTtcReminderText() {
  const dayLabel = selectedDayForDetail || getTomorrowHariName();
  const course = selectedCourseForDetail || "Jadwal Kuliah";
  const pendingTasks = getCourseTasks(course).filter(t => !t.done);
  if (pendingTasks.length > 0) {
    const lines = pendingTasks.map(t => `- ${t.text}${t.deadline ? ` (${t.deadline})` : ""}`).join("\n");
    return `[${dayLabel} - ${course}]\n${lines}\nPortal: ${window.location.href}`;
  }
  return `[${dayLabel} - ${course}] Persiapan materi & tugas kuliah — ${window.location.href}`;
}

document.getElementById("ttcCopyTaskBtn")?.addEventListener("click", () => {
  const txt = buildTtcReminderText();
  navigator.clipboard?.writeText(txt).then(() => {
    showToast("Pengingat tugas disalin!");
  });
});

document.getElementById("ttcOpenGTasksBtn")?.addEventListener("click", () => {
  const txt = buildTtcReminderText();
  navigator.clipboard?.writeText(txt).catch(() => {});
  showToast("Teks disalin! Tinggal tempel di Google Tasks");
  window.open("https://tasks.google.com/", "_blank", "noopener,noreferrer");
});

document.getElementById("ttcOtherDaysToggleBtn")?.addEventListener("click", () => {
  showOtherDays = !showOtherDays;
  renderTomorrowSection();
});

document.getElementById("ttcToggleAllBtn")?.addEventListener("click", () => {
  showAllSchedules = !showAllSchedules;
  renderAllSchedulesGrid();
});

document.getElementById("ttcEditToggleBtn")?.addEventListener("click", () => {
  if (!ttcLocked) {
    ttcSchedule = loadTtcSchedule();
    ttcLocked = true;
    saveTtcData();
    showToast("Perubahan dibatalkan, jadwal tetap terkunci");
  } else {
    ttcLocked = false;
  }
  renderTomorrowSection();
});

document.getElementById("ttcSaveLockBtn")?.addEventListener("click", () => {
  ttcLocked = true;
  saveTtcData();
  renderTomorrowSection();
  showToast("Jadwal mingguan disimpan & dikunci!");
});

// Pengaturan Tema Gelap & Terang
const themeToggleBtn = document.getElementById("themeToggleBtn");
function applyTheme(theme) {
  if (theme === "light") {
    document.body.classList.add("light-mode");
    themeToggleBtn.innerHTML = SVG_ICONS.moon;
    themeToggleBtn.title = "Beralih ke Tema Gelap";
  } else {
    document.body.classList.remove("light-mode");
    themeToggleBtn.innerHTML = SVG_ICONS.sun;
    themeToggleBtn.title = "Beralih ke Tema Terang";
  }
  localStorage.setItem("hcdt_theme", theme);
}

applyTheme(localStorage.getItem("hcdt_theme") || "dark");

themeToggleBtn.addEventListener("click", () => {
  const isLight = document.body.classList.contains("light-mode");
  const nextTheme = isLight ? "dark" : "light";
  applyTheme(nextTheme);
  showToast(nextTheme === "light" ? "Tema Terang aktif" : "Tema Gelap aktif");
});

// DOM Elements
const cardsContainer = document.getElementById("cardsContainer");
const emptyBox = document.getElementById("emptyBox");
const activeFilterLabel = document.getElementById("activeFilterLabel");
const progressText = document.getElementById("progressText");
const searchInput = document.getElementById("searchInput");
const clearBtn = document.getElementById("clearBtn");

// Carousel Interaction
const carouselTrack = document.getElementById("carouselTrack");
const dotBtns = document.querySelectorAll(".dot-btn");

carouselTrack.addEventListener("scroll", () => {
  const idx = Math.round(carouselTrack.scrollLeft / carouselTrack.clientWidth);
  dotBtns.forEach((d, i) => d.classList.toggle("active", i === idx));
});

dotBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const idx = Number(btn.dataset.slide);
    carouselTrack.scrollTo({ left: idx * carouselTrack.clientWidth, behavior: "smooth" });
  });
});

document.getElementById("goToCoursesBtn").addEventListener("click", () => {
  carouselTrack.scrollTo({ left: carouselTrack.clientWidth, behavior: "smooth" });
});

function updateCourseDropdownCounts() {
  const allModules = getAllModules();
  const countMap = {};
  allModules.forEach(m => {
    countMap[m.course] = (countMap[m.course] || 0) + 1;
  });
  document.querySelectorAll(".search-dd-item").forEach(btn => {
    const course = btn.dataset.ddCourse;
    const badge = btn.querySelector(".search-dd-badge");
    if (badge && course) {
      badge.textContent = `${countMap[course] || 0} Topik`;
    }
  });
}

function updateProgress() {
  const allModules = getAllModules();
  const validIds = new Set(allModules.map(m => m.id));
  const completedCount = studiedIds.filter(id => validIds.has(id)).length;
  progressText.textContent = `${completedCount} / ${allModules.length}`;
  updateCourseDropdownCounts();
}

function selectCourse(course, shouldScroll = true) {
  activeCourse = course;
  if (searchQuery) {
    searchQuery = "";
    searchInput.value = "";
    clearBtn.style.display = "none";
  }
  document.querySelectorAll(".subj-tile").forEach(t => {
    t.classList.toggle("active", t.dataset.course === course);
  });
  document.querySelectorAll(".course-cat-pill").forEach(pill => {
    pill.classList.toggle("active", pill.dataset.catCourse === course);
  });
  renderCards();
  if (shouldScroll) {
    scrollToCardsSection();
  }
}

document.querySelectorAll(".subj-tile").forEach(btn => {
  btn.addEventListener("click", () => selectCourse(btn.dataset.course, true));
});

function matchesCourseAlias(courseName, q) {
  if (!q) return true;
  const aliases = COURSE_ALIASES[courseName] || [];
  return aliases.some(alias => alias.startsWith(q) || (q.length >= 3 && (alias.includes(q) || q.includes(alias))));
}

let activeVideoModuleId = null;
let videoDockedInCard = false;

function isMobilePhoneDevice() {
  const ua = navigator.userAgent || "";
  const isMobileUa = /Android|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
  const isSmallScreenTouch = (window.screen && window.screen.width > 0 && window.screen.width < 768) && (navigator.maxTouchPoints > 0 || "ontouchstart" in window);
  return Boolean(isMobileUa || isSmallScreenTouch);
}

function syncMobilePhoneClass() {
  if (!document.documentElement) return;
  if (isMobilePhoneDevice()) {
    document.documentElement.classList.add("mobile-phone-mode");
  } else {
    document.documentElement.classList.remove("mobile-phone-mode");
  }
}
syncMobilePhoneClass();
window.addEventListener("resize", syncMobilePhoneClass);

const pvbEl = document.getElementById("persistentVideoBar");
const pvbTitleEl = document.getElementById("pvbTitle");
const pvbYtLinkEl = document.getElementById("pvbYtLink");
const pvbVideoSlotEl = document.getElementById("pvbVideoSlot");
const pvbDockBtn = document.getElementById("pvbDockBtn");
const pvbCloseBtn = document.getElementById("pvbCloseBtn");

function ensureVideoIframe(ytId, title) {
  let iframe = pvbVideoSlotEl.querySelector("iframe") || document.querySelector(`iframe[data-yt-id="${ytId}"]`);
  const targetSrc = `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0`;
  if (!iframe || iframe.dataset.ytId !== ytId) {
    const wrapper = document.createElement("div");
    wrapper.innerHTML = `<iframe data-yt-id="${ytId}" src="${targetSrc}" title="${title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    iframe = wrapper.firstElementChild;
  }
  return iframe;
}

function resetAnchoredCardStyle() {
  if (!pvbEl) return;
  pvbEl.classList.remove("pvb-anchored-card");
  pvbEl.style.top = "";
  pvbEl.style.left = "";
  pvbEl.style.width = "";
  pvbEl.style.height = "";
  pvbEl.style.maxWidth = "";
}

function syncDockedCardPosition(item) {
  if (!pvbEl || !item || !videoDockedInCard) {
    resetAnchoredCardStyle();
    return;
  }
  const cardSlot = document.getElementById(`card-video-slot-${item.id}`);
  if (!cardSlot) {
    resetAnchoredCardStyle();
    return;
  }
  const rect = cardSlot.getBoundingClientRect();
  const isVisibleInViewport = rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight;
  if (isVisibleInViewport) {
    pvbEl.classList.add("active");
    pvbEl.classList.add("pvb-anchored-card");
    document.body.classList.remove("has-persistent-video");
    pvbEl.style.top = `${Math.round(rect.top)}px`;
    pvbEl.style.left = `${Math.round(rect.left)}px`;
    pvbEl.style.width = `${Math.round(rect.width)}px`;
    pvbEl.style.height = `${Math.round(rect.height)}px`;
    pvbEl.style.maxWidth = `${Math.round(rect.width)}px`;
  } else {
    resetAnchoredCardStyle();
    pvbEl.classList.add("active");
    if (!isMobilePhoneDevice()) {
      document.body.classList.add("has-persistent-video");
    }
    window.clampFloatingVideoToViewport?.();
  }
}

function placeVideoPlayer(item) {
  if (!item || !item.ytId) {
    resetAnchoredCardStyle();
    pvbEl.classList.remove("active");
    document.body.classList.remove("has-persistent-video");
    pvbVideoSlotEl.innerHTML = "";
    return;
  }
  const iframe = ensureVideoIframe(item.ytId, item.title);
  pvbTitleEl.textContent = `${item.course} • ${item.title}`;
  pvbYtLinkEl.href = `https://www.youtube.com/watch?v=${item.ytId}`;

  // Pertahankan iframe tetap di pvbVideoSlotEl agar pemutaran video tidak terhenti/reload saat dipindah ke kartu
  if (iframe.parentElement !== pvbVideoSlotEl) {
    pvbVideoSlotEl.innerHTML = "";
    pvbVideoSlotEl.appendChild(iframe);
  }

  if (videoDockedInCard) {
    pvbDockBtn.textContent = "Kunci di Bawah";
    syncDockedCardPosition(item);
  } else {
    resetAnchoredCardStyle();
    pvbEl.classList.add("active");
    if (!isMobilePhoneDevice()) {
      document.body.classList.add("has-persistent-video");
    }
    pvbDockBtn.textContent = "Pindah ke Kartu";
    window.clampFloatingVideoToViewport?.();
  }
}

window.undockVideoToBottom = function() {
  videoDockedInCard = false;
  if (activeVideoModuleId) {
    const item = getAllModules().find(m => m.id === activeVideoModuleId);
    placeVideoPlayer(item || null);
  }
};

window.addEventListener("scroll", () => {
  if (videoDockedInCard && activeVideoModuleId) {
    const item = getAllModules().find(m => m.id === activeVideoModuleId);
    if (item) syncDockedCardPosition(item);
  }
}, { passive: true });

window.addEventListener("resize", () => {
  if (videoDockedInCard && activeVideoModuleId) {
    const item = getAllModules().find(m => m.id === activeVideoModuleId);
    if (item) syncDockedCardPosition(item);
  }
});

pvbDockBtn.addEventListener("click", () => {
  videoDockedInCard = !videoDockedInCard;
  if (activeVideoModuleId) {
    openPanels[activeVideoModuleId] = videoDockedInCard ? "video" : (openPanels[activeVideoModuleId] || null);
  }
  renderCards();
});

pvbCloseBtn.addEventListener("click", () => {
  activeVideoModuleId = null;
  videoDockedInCard = false;
  resetAnchoredCardStyle();
  pvbEl.classList.remove("active");
  document.body.classList.remove("has-persistent-video");
  pvbVideoSlotEl.innerHTML = "";
  renderCards();
});

// Fitur geser (drag) & perbesar/perkecil khusus mode laptop/PC (!isMobilePhoneDevice && >= 768px)
(function initDesktopFloatingVideoControls() {
  if (!pvbEl) return;

  // Hanya aktif di laptop/PC sungguhan; mode HP (satu layar maupun desktop site HP) tidak tersentuh
  const isLaptopDesktop = () =>
    !isMobilePhoneDevice() &&
    !document.documentElement.classList.contains("mobile-phone-mode") &&
    window.matchMedia("(min-width: 768px)").matches;

  const pvbHeaderEl = pvbEl.querySelector(".pvb-header");
  const pvbActionsEl = pvbEl.querySelector(".pvb-actions");

  const SIZE_PRESETS = [
    { label: "Perbesar", width: 420 },
    { label: "Besar", width: 580 },
    { label: "Kecil", width: 290 }
  ];
  let sizeIdx = 0;

  let sizeBtn = document.getElementById("pvbResizeCycleBtn");
  if (!sizeBtn) {
    sizeBtn = document.createElement("button");
    sizeBtn.type = "button";
    sizeBtn.className = "weekly-toggle-btn pvb-desktop-only-btn";
    sizeBtn.id = "pvbResizeCycleBtn";
    sizeBtn.title = "Ubah ukuran jendela video (Kecil / Sedang / Besar)";
  }
  sizeBtn.textContent = SIZE_PRESETS[(sizeIdx + 1) % SIZE_PRESETS.length].label;

  let resetPosBtn = document.getElementById("pvbResetPosBtn");
  if (!resetPosBtn) {
    resetPosBtn = document.createElement("button");
    resetPosBtn.type = "button";
    resetPosBtn.className = "weekly-toggle-btn pvb-desktop-only-btn";
    resetPosBtn.id = "pvbResetPosBtn";
    resetPosBtn.title = "Kembalikan ke pojok kiri bawah";
    resetPosBtn.textContent = "Pojok";
  }

  if (pvbActionsEl && pvbCloseBtn) {
    if (!resetPosBtn.parentElement) pvbActionsEl.insertBefore(resetPosBtn, pvbCloseBtn);
    if (!sizeBtn.parentElement) pvbActionsEl.insertBefore(sizeBtn, resetPosBtn);
  }

  let resizeHandle = pvbEl.querySelector(".pvb-resize-handle");
  if (!resizeHandle) {
    resizeHandle = document.createElement("div");
    resizeHandle.className = "pvb-resize-handle pvb-desktop-only-handle";
    resizeHandle.title = "Tarik untuk memperbesar atau memperkecil";
    resizeHandle.innerHTML = "&#8599;";
    pvbEl.appendChild(resizeHandle);
  }

  function clampFloatingVideoToViewport() {
    if (!isLaptopDesktop() || !pvbEl.classList.contains("active") || videoDockedInCard) return;

    const margin = 12;
    const minW = 260;
    const maxW = Math.max(minW, window.innerWidth - margin * 2);
    const currentStyleW = parseFloat(pvbEl.style.width);
    const targetW = Math.min(
      Math.max(minW, Number.isFinite(currentStyleW) && currentStyleW > 0 ? currentStyleW : SIZE_PRESETS[sizeIdx].width),
      maxW
    );

    pvbEl.style.width = `${Math.round(targetW)}px`;
    pvbEl.style.maxWidth = `calc(100vw - ${margin * 2}px)`;

    const hasExplicitLeft = pvbEl.style.left && pvbEl.style.left !== "auto";
    const hasExplicitTop = pvbEl.style.top && pvbEl.style.top !== "auto";

    if (hasExplicitLeft || hasExplicitTop) {
      const rect = pvbEl.getBoundingClientRect();
      const elW = rect.width || targetW;
      const elH = rect.height || 240;
      const maxLeft = Math.max(margin, window.innerWidth - elW - margin);
      const maxTop = Math.max(margin, window.innerHeight - elH - margin);

      const curLeft = hasExplicitLeft ? parseFloat(pvbEl.style.left) : rect.left;
      const curTop = hasExplicitTop ? parseFloat(pvbEl.style.top) : rect.top;

      const clampedLeft = Math.min(Math.max(margin, Number.isFinite(curLeft) ? curLeft : margin), maxLeft);
      const clampedTop = Math.min(Math.max(margin, Number.isFinite(curTop) ? curTop : margin), maxTop);

      pvbEl.style.left = `${Math.round(clampedLeft)}px`;
      pvbEl.style.top = `${Math.round(clampedTop)}px`;
      pvbEl.style.right = "auto";
      pvbEl.style.bottom = "auto";
    } else {
      pvbEl.style.top = "auto";
      pvbEl.style.right = "auto";
      pvbEl.style.left = "18px";
      pvbEl.style.bottom = "18px";
    }
  }

  window.clampFloatingVideoToViewport = clampFloatingVideoToViewport;

  function applyDesktopWidth(pxWidth) {
    if (!isLaptopDesktop()) return;
    const maxW = Math.max(260, window.innerWidth - 24);
    const clampedW = Math.min(Math.max(260, pxWidth), maxW);
    pvbEl.style.width = `${Math.round(clampedW)}px`;
    pvbEl.style.maxWidth = "calc(100vw - 24px)";
    clampFloatingVideoToViewport();
  }

  function resetToBottomLeft() {
    if (!isLaptopDesktop()) return;
    pvbEl.style.top = "auto";
    pvbEl.style.right = "auto";
    pvbEl.style.left = "18px";
    pvbEl.style.bottom = "18px";
    applyDesktopWidth(SIZE_PRESETS[sizeIdx].width);
  }

  sizeBtn.addEventListener("click", e => {
    e.stopPropagation();
    if (!isLaptopDesktop()) return;
    sizeIdx = (sizeIdx + 1) % SIZE_PRESETS.length;
    applyDesktopWidth(SIZE_PRESETS[sizeIdx].width);
    sizeBtn.textContent = SIZE_PRESETS[(sizeIdx + 1) % SIZE_PRESETS.length].label;
  });

  resetPosBtn.addEventListener("click", e => {
    e.stopPropagation();
    if (!isLaptopDesktop()) return;
    sizeIdx = 0;
    sizeBtn.textContent = SIZE_PRESETS[1].label;
    resetToBottomLeft();
  });

  // Drag jendela video di mode laptop
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let origLeft = 18;
  let origTop = 0;

  pvbHeaderEl?.addEventListener("mousedown", e => {
    if (!isLaptopDesktop() || videoDockedInCard) return;
    if (e.target.closest("button, a")) return;
    isDragging = true;
    const rect = pvbEl.getBoundingClientRect();
    origLeft = rect.left;
    origTop = rect.top;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    pvbEl.style.left = `${Math.round(origLeft)}px`;
    pvbEl.style.top = `${Math.round(origTop)}px`;
    pvbEl.style.right = "auto";
    pvbEl.style.bottom = "auto";
    pvbEl.classList.add("is-interacting");
    document.body.classList.add("pvb-dragging");
    e.preventDefault();
  });

  // Resize bebas via sudut kanan atas di mode laptop
  let isResizing = false;
  let resizeStartX = 0;
  let resizeStartY = 0;
  let origWidth = 420;

  resizeHandle.addEventListener("mousedown", e => {
    if (!isLaptopDesktop() || videoDockedInCard) return;
    isResizing = true;
    const rect = pvbEl.getBoundingClientRect();
    origWidth = rect.width;
    origLeft = rect.left;
    origTop = rect.top;
    resizeStartX = e.clientX;
    resizeStartY = e.clientY;
    pvbEl.style.left = `${Math.round(origLeft)}px`;
    pvbEl.style.top = `${Math.round(origTop)}px`;
    pvbEl.style.right = "auto";
    pvbEl.style.bottom = "auto";
    pvbEl.classList.add("is-interacting");
    document.body.classList.add("pvb-dragging");
    e.preventDefault();
    e.stopPropagation();
  });

  window.addEventListener("mousemove", e => {
    if (!isLaptopDesktop()) return;
    if (isDragging) {
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      const rect = pvbEl.getBoundingClientRect();
      const margin = 10;
      const maxLeft = Math.max(margin, window.innerWidth - rect.width - margin);
      const maxTop = Math.max(margin, window.innerHeight - rect.height - margin);
      const nextLeft = Math.min(Math.max(margin, origLeft + dx), maxLeft);
      const nextTop = Math.min(Math.max(margin, origTop + dy), maxTop);
      pvbEl.style.left = `${Math.round(nextLeft)}px`;
      pvbEl.style.top = `${Math.round(nextTop)}px`;
    } else if (isResizing) {
      const dx = e.clientX - resizeStartX;
      const dy = resizeStartY - e.clientY;
      const delta = Math.max(dx, dy);
      const maxAllowedWidth = Math.max(260, window.innerWidth - origLeft - 12);
      const nextWidth = Math.min(Math.max(260, origWidth + delta), maxAllowedWidth);
      pvbEl.style.width = `${Math.round(nextWidth)}px`;
      clampFloatingVideoToViewport();
    }
  });

  window.addEventListener("mouseup", () => {
    if (isDragging || isResizing) {
      isDragging = false;
      isResizing = false;
      pvbEl.classList.remove("is-interacting");
      document.body.classList.remove("pvb-dragging");
      clampFloatingVideoToViewport();
    }
  });

  window.addEventListener("resize", () => {
    if (!isLaptopDesktop()) {
      pvbEl.style.width = "";
      pvbEl.style.maxWidth = "";
      pvbEl.style.left = "";
      pvbEl.style.top = "";
      pvbEl.style.right = "";
      pvbEl.style.bottom = "";
      return;
    }
    clampFloatingVideoToViewport();
  });
})();

function formatSingleParagraphSummary(item) {
  const cleanSummary = (item.summary || "")
    .replace(/\s*\n+\s*/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
  const firstTerm = (item.glossary && item.glossary[0]) ? item.glossary[0].term : "";
  if (!firstTerm || cleanSummary.toLowerCase().includes(firstTerm.toLowerCase())) {
    return cleanSummary;
  }
  return `${cleanSummary} Pemahaman konsep ini diperkuat melalui penguasaan istilah kunci seperti ${firstTerm} agar penerapan rumus dan analisis kasus lebih tepat.`;
}

function getEnrichedGlossary(item) {
  const list = Array.isArray(item.glossary) ? [...item.glossary] : [];
  const courseDefaults = {
    "Dasar Teknik Elektro": [
      { term: "Tegangan (Volt)", def: "Beda potensial listrik antar dua titik yang mendorong pergerakan muatan dalam rangkaian." },
      { term: "Arus Listrik (Ampere)", def: "Laju aliran muatan listrik per satuan waktu melalui penampang penghantar." }
    ],
    "Kalkulus Dasar": [
      { term: "Limit Fungsi", def: "Nilai pendekatan suatu fungsi saat variabel bebas mendekati titik tertentu dari arah kiri maupun kanan." },
      { term: "Laju Perubahan", def: "Ukuran seberapa cepat nilai suatu fungsi berubah relatif terhadap perubahan variabel masukannya." }
    ],
    "Fisika": [
      { term: "Besaran Vektor", def: "Besaran fisis yang memiliki nilai (magnitudo) sekaligus arah dalam ruang." },
      { term: "Medan Listrik", def: "Wilayah di sekitar muatan listrik yang memberikan gaya elektrostatis pada muatan uji." }
    ],
    "Aljabar Linear": [
      { term: "Matriks", def: "Susunan bilangan atau simbol berbentuk baris dan kolom untuk memodelkan transformasi dan sistem persamaan." },
      { term: "Sistem Persamaan Linear (SPL)", def: "Kumpulan persamaan linear yang diselesaikan secara simultan untuk menentukan nilai variabel." }
    ],
    "Kimia": [
      { term: "Reaksi Redoks", def: "Proses kimia yang melibatkan pelepasan elektron (oksidasi) dan penerimaan elektron (reduksi)." },
      { term: "Sel Elektrokimia", def: "Perangkat yang mengaitkan reaksi kimia dengan energi listrik, seperti pada baterai atau sel volta." }
    ],
    "Pemrograman Dasar": [
      { term: "Algoritma", def: "Urutan langkah logis dan terstruktur untuk menyelesaikan masalah komputasi." },
      { term: "Variabel & Tipe Data", def: "Wadah penyimpanan nilai di memori program beserta jenis data yang dikelolanya." }
    ],
    "Basic English for International Communication (BEIC)": [
      { term: "Academic Vocabulary", def: "Kosakata formal dan teknis yang digunakan dalam komunikasi ilmiah maupun presentasi profesional." },
      { term: "Clarity & Coherence", def: "Kejelasan struktur kalimat dan keterkaitan antaride agar pesan mudah dipahami audiens global." }
    ],
    "Bahasa Indonesia": [
      { term: "EYD V", def: "Pedoman resmi tata bahasa, ejaan, tanda baca, dan penulisan istilah dalam bahasa Indonesia baku." },
      { term: "Kalimat Efektif", def: "Kalimat yang menyampaikan gagasan secara tepat, hemat kata, logis, dan sesuai kaidah." }
    ],
    "Pendidikan Kewarganegaraan (PKn)": [
      { term: "Konstitusi", def: "Hukum dasar tertulis maupun tidak tertulis yang menjadi landasan penyelenggaraan negara dan hak warga." },
      { term: "Identitas Nasional", def: "Karakter pembeda dan nilai bersama yang memperkuat persatuan bangsa di tengah arus globalisasi." }
    ]
  };

  const existingNames = new Set(list.map(g => (g.term || "").toLowerCase()));
  const extras = courseDefaults[item.course] || [];
  for (const ex of extras) {
    if (list.length >= 3) break;
    if (!existingNames.has(ex.term.toLowerCase())) {
      list.push(ex);
      existingNames.add(ex.term.toLowerCase());
    }
  }
  return list;
}

function renderCards() {
  const allModules = getAllModules();
  const q = searchQuery.trim().toLowerCase();
  const filtered = allModules.filter(item => {
    const matchCourse = activeCourse === "all" || item.course === activeCourse;
    const gText = (item.glossary || []).map(g => `${g.term} ${g.def}`).join(" ").toLowerCase();
    const matchQ = !q ||
      item.course.toLowerCase().includes(q) ||
      matchesCourseAlias(item.course, q) ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      (item.contributor || "").toLowerCase().includes(q) ||
      gText.includes(q);
    return matchCourse && matchQ;
  });

  visibleTopicIds = filtered.map(m => m.id);
  if (focusedTopicId && !visibleTopicIds.includes(focusedTopicId)) {
    focusedTopicId = null;
  }

  const activeFocusItem = focusedTopicId ? filtered.find(m => m.id === focusedTopicId) : null;
  const displayList = activeFocusItem ? [activeFocusItem] : filtered;

  document.body.classList.toggle("focus-mode", Boolean(activeFocusItem));

  const shortLabel = activeCourse === "all" ? "Semua" : activeCourse.split("(")[0].trim();
  if (activeFocusItem) {
    const idx = visibleTopicIds.indexOf(activeFocusItem.id);
    activeFilterLabel.textContent = `Fokus Topik (${idx + 1}/${visibleTopicIds.length})`;
    const prevBtn = document.getElementById("prevFocusBtn");
    const nextBtn = document.getElementById("nextFocusBtn");
    if (prevBtn) prevBtn.disabled = idx <= 0;
    if (nextBtn) nextBtn.disabled = idx >= visibleTopicIds.length - 1;
  } else {
    activeFilterLabel.textContent = `${shortLabel} (${filtered.length})`;
  }

  if (displayList.length === 0) {
    cardsContainer.innerHTML = "";
    emptyBox.style.display = "block";
    return;
  }

  emptyBox.style.display = "none";
  cardsContainer.innerHTML = displayList.map(item => {
    const isStudied = studiedIds.includes(item.id);
    const activeTab = openPanels[item.id] || null;
    const isPlayingThis = activeVideoModuleId === item.id;
    const canDelete = item.isCustom && (!currentUser || !item.uid || item.uid === currentUser.uid);
    const oneParaSummary = formatSingleParagraphSummary(item);
    const enrichedGlossary = getEnrichedGlossary(item);

    return `
      <article class="topic-card ${isStudied ? "studied" : ""}" id="card-${item.id}">
        <div class="card-meta">
          <span class="course-pill">${item.course}</span>
          <span class="week-label">${(item.week || "").replace(/^Pekan /i, "Materi")}${isStudied ? ` <span class="week-done-tag">&bull; Selesai</span>` : ""}</span>
        </div>

        <h3 class="topic-title">${item.title}</h3>

        <div class="contributor-line">
          <span class="contributor-meta">${item.isCustom ? `⭐ Oleh: <b>${item.contributor || "Mahasiswa"}</b>` : `${SVG_ICONS.book} Kurasi RPS UNPAM`}</span>
          ${canDelete ? `<button type="button" class="del-custom-btn" onclick="deleteCustomVideo('${item.id}')">Hapus</button>` : ""}
        </div>

        <div class="tool-pills">
          <button type="button" class="tool-btn btn-video ${(activeTab === "video" || isPlayingThis) ? "active" : ""}" onclick="toggleDrawer('${item.id}', 'video')">
            ${SVG_ICONS.play} ${isPlayingThis ? "Video Aktif" : "Video"}
          </button>
          <button type="button" class="tool-btn btn-summary ${activeTab === "summary" ? "active" : ""}" onclick="toggleDrawer('${item.id}', 'summary')">
            ${SVG_ICONS.summary} Ringkasan
          </button>
          <button type="button" class="tool-btn btn-terms ${activeTab === "terms" ? "active" : ""}" onclick="toggleDrawer('${item.id}', 'terms')">
            ${SVG_ICONS.terms} Istilah
          </button>
        </div>

        <button type="button" class="btn-wa-share" onclick="shareToWhatsApp('${item.id}')">
          ${SVG_ICONS.share} Bagikan ke WhatsApp Kelas
        </button>

        <!-- Drawer 1: Video Player -->
        <div class="drawer ${activeTab === "video" ? "open" : ""}">
          <div class="video-box">
            <div class="video-topbar">
              <span>Pemutar YouTube</span>
              <div class="card-video-topbar-actions">
                <button type="button" class="mini-action" style="flex:0 1 auto; padding:4px 9px; font-size:11px;" onclick="undockVideoToBottom()">Kunci di Bawah</button>
                <a href="https://www.youtube.com/watch?v=${item.ytId}" target="_blank" rel="noopener noreferrer" class="ext-yt-link">${SVG_ICONS.external} Buka di YouTube</a>
              </div>
            </div>
            <div class="video-aspect" id="card-video-slot-${item.id}"></div>
          </div>
        </div>

        <!-- Drawer 2: Ringkasan Konsep (1 Paragraf) -->
        <div class="drawer ${activeTab === "summary" ? "open" : ""}">
          <div class="summary-panel">
            <div class="cpmk-badge">${item.cpmk}</div>
            <p class="summary-body">${oneParaSummary}</p>
            <div class="drawer-footer-btns">
              <button type="button" class="mini-action" onclick="copySummary('${item.id}')">${SVG_ICONS.copy} Salin</button>
              <button type="button" class="mini-action ${isStudied ? "done-active" : ""}" onclick="toggleStudied('${item.id}')">
                ${isStudied ? `${SVG_ICONS.check} Sudah Paham` : `${SVG_ICONS.square} Tandai Selesai`}
              </button>
            </div>
          </div>
        </div>

        <!-- Drawer 3: Glosarium Istilah Diperlengkap -->
        <div class="drawer ${activeTab === "terms" ? "open" : ""}">
          <div class="terms-panel">
            ${enrichedGlossary.map(g => `
              <div class="term-row">
                <strong>${g.term}</strong>
                <span>${g.def}</span>
              </div>
            `).join("")}
          </div>
        </div>
      </article>
    `;
  }).join("");

  const playingItem = activeVideoModuleId ? allModules.find(m => m.id === activeVideoModuleId) : null;
  placeVideoPlayer(playingItem);
}

// Klik tombol "Video" langsung mengunci pemutar di bilah bawah layar
window.toggleDrawer = function(id, tabName) {
  const item = getAllModules().find(m => m.id === id);
  if (tabName === "video") {
    if (activeVideoModuleId === id && !videoDockedInCard) {
      activeVideoModuleId = null;
      videoDockedInCard = false;
      openPanels[id] = null;
    } else {
      activeVideoModuleId = id;
      videoDockedInCard = false;
      if (openPanels[id] === "video") {
        openPanels[id] = null;
      }
    }
    renderCards();
    return;
  }

  if (openPanels[id] === tabName) {
    openPanels[id] = null;
  } else {
    openPanels[id] = tabName;
    if (activeVideoModuleId === id && item) {
      videoDockedInCard = false;
    }
  }
  renderCards();
};

window.copySummary = function(id) {
  const item = getAllModules().find(m => m.id === id);
  if (!item) return;
  navigator.clipboard.writeText(`${item.title}\n\n${item.summary}`).then(() => {
    showToast("Ringkasan disalin!");
  });
};

window.toggleStudied = function(id) {
  if (studiedIds.includes(id)) {
    studiedIds = studiedIds.filter(x => x !== id);
  } else {
    studiedIds.push(id);
    showToast("Ditandai selesai!");
  }
  localStorage.setItem("hcdt_studied_ids", JSON.stringify(studiedIds));
  updateProgress();
  renderCards();
  if (window.WatchTracker && typeof window.WatchTracker.renderHistorySummaryPanel === "function") {
    window.WatchTracker.renderHistorySummaryPanel();
  }
};

function executeSearchAndScroll() {
  searchQuery = searchInput.value;
  clearBtn.style.display = searchQuery ? "flex" : "none";
  if (searchQuery.trim() && activeCourse !== "all") {
    activeCourse = "all";
    document.querySelectorAll(".subj-tile").forEach(t => {
      t.classList.toggle("active", t.dataset.course === "all");
    });
  }
  renderCards();
  if (searchQuery.trim()) {
    searchInput.blur();
    scrollToCardsSection();
  }
}

searchInput.addEventListener("input", e => {
  searchQuery = e.target.value;
  clearBtn.style.display = searchQuery ? "flex" : "none";
  if (searchQuery.trim() && activeCourse !== "all") {
    activeCourse = "all";
    document.querySelectorAll(".subj-tile").forEach(t => {
      t.classList.toggle("active", t.dataset.course === "all");
    });
  }
  renderCards();
});

searchInput.addEventListener("keydown", e => {
  if (e.key === "Enter") {
    e.preventDefault();
    executeSearchAndScroll();
  }
});

document.getElementById("searchSubmitBtn").addEventListener("click", () => {
  executeSearchAndScroll();
});

clearBtn.addEventListener("click", () => {
  searchQuery = "";
  searchInput.value = "";
  clearBtn.style.display = "none";
  renderCards();
});

document.getElementById("resetFilterBtn").addEventListener("click", () => {
  searchQuery = "";
  searchInput.value = "";
  clearBtn.style.display = "none";
  selectCourse("all", false);
});

// Modal Testing HCDT
const feedbackModal = document.getElementById("feedbackModal");
const rekapList = document.getElementById("rekapList");
const rekapCountLabel = document.getElementById("rekapCountLabel");

function renderRespondents() {
  rekapCountLabel.textContent = `Rekap Responden (${respondents.length})`;
  if (respondents.length === 0) {
    rekapList.innerHTML = `<div style="color:var(--text-muted); font-style:italic;">Belum ada data responden.</div>`;
    return;
  }
  rekapList.innerHTML = respondents.map((r, i) => `
    <div class="rekap-item">
      <strong>${i + 1}. ${r.name}</strong> &bull; Rata-rata: ${r.avg}/5
      ${r.note ? `<br><span style="color:var(--text-muted);">"${r.note}"</span>` : ""}
    </div>
  `).join("");
}

document.getElementById("openModalBtn").addEventListener("click", () => {
  renderRespondents();
  feedbackModal.classList.add("open");
});

document.getElementById("closeModalBtn").addEventListener("click", () => {
  feedbackModal.classList.remove("open");
});

feedbackModal.addEventListener("click", e => {
  if (e.target === feedbackModal) feedbackModal.classList.remove("open");
});

document.getElementById("submitFeedbackBtn").addEventListener("click", () => {
  const name = document.getElementById("fbName").value.trim() || "Responden Anonim";
  const u1 = Number(document.getElementById("u1").value);
  const u2 = Number(document.getElementById("u2").value);
  const u3 = Number(document.getElementById("u3").value);
  const u4 = Number(document.getElementById("u4").value);
  const u5 = Number(document.getElementById("u5").value);
  const note = document.getElementById("fbNote").value.trim();
  const avg = ((u1 + u2 + u3 + u4 + u5) / 5).toFixed(2);

  respondents.push({ name, u1, u2, u3, u4, u5, avg, note });
  localStorage.setItem("hcdt_respondents", JSON.stringify(respondents));
  document.getElementById("fbName").value = "";
  document.getElementById("fbNote").value = "";
  renderRespondents();
  showToast("Penilaian tersimpan!");
});

document.getElementById("copyRekapBtn").addEventListener("click", () => {
  if (respondents.length === 0) return showToast("Belum ada data.");
  const totalAvg = (respondents.reduce((s, r) => s + Number(r.avg), 0) / respondents.length).toFixed(2);
  let out = `REKAP UJI KETERBACAAN HCDT (${respondents.length} Responden | Rata-rata: ${totalAvg}/5.00)\n`;
  respondents.forEach((r, i) => {
    out += `${i + 1}. ${r.name} [U1:${r.u1}, U2:${r.u2}, U3:${r.u3}, U4:${r.u4}, U5:${r.u5} | Avg:${r.avg}]${r.note ? ` - ${r.note}` : ""}\n`;
  });
  navigator.clipboard.writeText(out).then(() => showToast("Rekap disalin!"));
});

window.focusSingleTopic = function(id) {
  focusedTopicId = id;
  if (!openPanels[id]) {
    openPanels[id] = "summary";
  }
  renderCards();
  scrollToCardsSection();
};

window.exitFocusMode = function() {
  focusedTopicId = null;
  renderCards();
  scrollToCardsSection();
};

document.getElementById("exitFocusBtn").addEventListener("click", () => {
  window.exitFocusMode();
});

document.getElementById("prevFocusBtn").addEventListener("click", () => {
  const idx = visibleTopicIds.indexOf(focusedTopicId);
  if (idx > 0) {
    window.focusSingleTopic(visibleTopicIds[idx - 1]);
  }
});

document.getElementById("nextFocusBtn").addEventListener("click", () => {
  const idx = visibleTopicIds.indexOf(focusedTopicId);
  if (idx >= 0 && idx < visibleTopicIds.length - 1) {
    window.focusSingleTopic(visibleTopicIds[idx + 1]);
  }
});

cardsContainer.addEventListener("click", e => {
  if (!document.body.classList.contains("focus-mode")) {
    const card = e.target.closest(".topic-card");
    if (!card) return;
    if (e.target.closest("button, a, iframe, .drawer, .tool-pills, .btn-wa-share, .del-custom-btn")) return;
    const id = card.id.replace(/^card-/, "");
    if (id) {
      window.focusSingleTopic(id);
    }
  }
});

// Konfirmasi keamanan sebelum menghapus video custom agar tidak terhapus tidak sengaja
document.addEventListener("click", function(e) {
  const btn = e.target.closest("button, a, [role='button']");
  if (!btn) return;
  if (btn.dataset.confirmedDelete === "1") {
    delete btn.dataset.confirmedDelete;
    return;
  }
  const cls = (btn.className || "").toString().toLowerCase();
  if (cls.includes("del-custom-btn")) {
    e.preventDefault();
    e.stopImmediatePropagation();
    if (window.confirm("Yakin ingin menghapus video rekomendasi ini?")) {
      btn.dataset.confirmedDelete = "1";
      btn.click();
    }
  }
}, true);

// Dropdown 9 Mata Kuliah di Menu Pencarian
const searchCourseDropdown = document.getElementById("searchCourseDropdown");
const searchBoxEl = document.querySelector(".search-box");

function openSearchDropdown() {
  if (searchCourseDropdown) {
    searchCourseDropdown.classList.add("open");
  }
}

function closeSearchDropdown() {
  if (searchCourseDropdown) {
    searchCourseDropdown.classList.remove("open");
  }
}

if (searchInput) {
  searchInput.addEventListener("focus", () => {
    if (!searchInput.value.trim()) {
      openSearchDropdown();
    }
  });
  searchInput.addEventListener("input", () => {
    if (!searchInput.value.trim()) {
      openSearchDropdown();
    } else {
      closeSearchDropdown();
    }
  });
}

document.querySelectorAll(".search-dd-item").forEach(itemBtn => {
  itemBtn.addEventListener("click", () => {
    const chosenCourse = itemBtn.dataset.ddCourse;
    if (!chosenCourse) return;
    document.querySelectorAll(".search-dd-item").forEach(b => b.classList.toggle("active", b === itemBtn));
    closeSearchDropdown();
    selectCourse(chosenCourse, true);
  });
});

document.addEventListener("click", e => {
  if (searchBoxEl && !searchBoxEl.contains(e.target)) {
    closeSearchDropdown();
  }
});

// Interaksi Panduan Slide 2 & Slide 3
const mascotKhusnulImg = document.getElementById("mascotKhusnulImg");
const animeBubbleBtn = document.getElementById("animeBubbleBtn");
const khusnulLines = [
  "Pilih mata kuliah lewat kolom pencarian di atas, lalu pelajari video berdampingan dengan ringkasan konsep dan glosarium istilah.",
  "Tips belajar efektif: buka tab Ringkasan atau Istilah saat video diputar agar pemutar tetap mengunci di bagian bawah layar."
];
let khusnulIdx = 0;

function cycleKhusnulTip() {
  khusnulIdx = (khusnulIdx + 1) % khusnulLines.length;
  if (animeBubbleBtn) animeBubbleBtn.textContent = khusnulLines[khusnulIdx];
}

if (mascotKhusnulImg) mascotKhusnulImg.addEventListener("click", cycleKhusnulTip);
if (animeBubbleBtn) animeBubbleBtn.addEventListener("click", cycleKhusnulTip);

const mascotStefanusImg = document.getElementById("mascotStefanusImg");
const stefanusBubbleBtn = document.getElementById("stefanusBubbleBtn");
const stefanusLines = [
  "Kelola jadwal kuliah mingguan serta daftar tugas tiap mata kuliah dan salin pengingat langsung ke Google Tasks.",
  "Tips produktivitas: klik mata kuliah pada jadwal hari ini atau buka jadwal besok & hari lain lewat tombol di bagian bawah kartu hari ini."
];
let stefanusIdx = 0;

function cycleStefanusTip() {
  stefanusIdx = (stefanusIdx + 1) % stefanusLines.length;
  if (stefanusBubbleBtn) stefanusBubbleBtn.textContent = stefanusLines[stefanusIdx];
}

if (mascotStefanusImg) mascotStefanusImg.addEventListener("click", cycleStefanusTip);
if (stefanusBubbleBtn) stefanusBubbleBtn.addEventListener("click", cycleStefanusTip);

const guideJumpTopikBtn = document.getElementById("guideJumpTopikBtn");
if (guideJumpTopikBtn) {
  guideJumpTopikBtn.addEventListener("click", () => scrollToCardsSection());
}

// Navigasi tombol biru ke Slide 4 (Tanya Jawab AI)
const goToQaSlideBtn = document.getElementById("goToQaSlideBtn");
if (goToQaSlideBtn && carouselTrack) {
  goToQaSlideBtn.addEventListener("click", () => {
    carouselTrack.scrollTo({ left: 3 * carouselTrack.clientWidth, behavior: "smooth" });
  });
}

// Tombol kembali dari Slide 4 (Tanya Jawab AI) ke Slide 1 (Beranda)
const qaBackSlideBtn = document.getElementById("qaBackSlideBtn");
if (qaBackSlideBtn && carouselTrack) {
  qaBackSlideBtn.addEventListener("click", () => {
    carouselTrack.scrollTo({ left: 0, behavior: "smooth" });
  });
}

// Filter kategori mata kuliah di beranda
document.querySelectorAll(".course-cat-pill").forEach(pill => {
  pill.addEventListener("click", () => {
    const chosenCat = pill.dataset.catCourse || "all";
    selectCourse(chosenCat, chosenCat !== "all");
  });
});

// Pintasan AI Eksternal & Pencarian Google Luas di Slide 4
const qaCourseFilter = document.getElementById("qaCourseFilter");
const qaQuestionInput = document.getElementById("qaQuestionInput");
const qaAskBtn = document.getElementById("qaAskBtn");
const qaAnswerBox = document.getElementById("qaAnswerBox");
const qaQuickChipsBox = document.getElementById("qaQuickChips");
const copyPromptForAiBtn = document.getElementById("copyPromptForAiBtn");

const COURSE_QUICK_CHIPS = {
  all: [
    { q: "hukum ohm dan kirchhoff", label: "Hukum Ohm & KCL/KVL" },
    { q: "limit fungsi dan turunan", label: "Limit & Turunan" },
    { q: "sel volta redoks elektrolisis baterai", label: "Sel Volta & Redoks" },
    { q: "percabangan perulangan algoritma python", label: "Algoritma & Loop Python" },
    { q: "eyd kalimat efektif", label: "EYD V & Kalimat Efektif" }
  ],
  "Dasar Teknik Elektro": [
    { q: "hukum ohm tegangan arus hambatan", label: "Hukum Ohm & Tegangan" },
    { q: "hukum kirchhoff kcl kvl rangkaian", label: "Kirchhoff (KCL & KVL)" },
    { q: "resistor seri paralel daya listrik", label: "Resistor & Daya Listrik" }
  ],
  "Kalkulus Dasar": [
    { q: "limit fungsi pendekatan kontinu", label: "Limit Fungsi" },
    { q: "turunan diferensial laju perubahan", label: "Turunan & Laju Perubahan" },
    { q: "nilai mutlak pertidaksamaan", label: "Nilai Mutlak & Pertidaksamaan" }
  ],
  "Fisika": [
    { q: "besaran vektor resultan arah", label: "Besaran Vektor" },
    { q: "hukum coulomb medan listrik", label: "Coulomb & Medan Listrik" },
    { q: "hukum gauss fluks elektrostatis", label: "Hukum Gauss & Fluks" }
  ],
  "Aljabar Linear": [
    { q: "matriks baris kolom transpos", label: "Operasi Matriks" },
    { q: "sistem persamaan linear spl", label: "Sistem Persamaan Linear" },
    { q: "eliminasi gauss jordan", label: "Eliminasi Gauss-Jordan" }
  ],
  "Kimia": [
    { q: "sel volta potensial sel baterai", label: "Sel Volta & Baterai" },
    { q: "reaksi redoks oksidasi reduksi", label: "Reaksi Redoks" },
    { q: "elektrolisis sel elektrokimia", label: "Elektrolisis" }
  ],
  "Pemrograman Dasar": [
    { q: "algoritma flowchart langkah logis", label: "Algoritma & Flowchart" },
    { q: "variabel tipe data python", label: "Variabel & Tipe Data" },
    { q: "percabangan perulangan loop python", label: "Percabangan & Loop Python" }
  ],
  "Basic English for International Communication (BEIC)": [
    { q: "academic vocabulary komunikasi ilmiah", label: "Academic Vocabulary" },
    { q: "presentation clarity coherence", label: "Clarity & Presentation" },
    { q: "tenses grammar communication", label: "Grammar & Communication" }
  ],
  "Bahasa Indonesia": [
    { q: "eyd ejaan tanda baca baku", label: "EYD V & Ejaan Baku" },
    { q: "kalimat efektif koherensi", label: "Kalimat Efektif" },
    { q: "paragraf gagasan utama", label: "Struktur Paragraf" }
  ],
  "Pendidikan Kewarganegaraan (PKn)": [
    { q: "konstitusi uud hak kewajiban", label: "Konstitusi & UUD" },
    { q: "identitas nasional integrasi", label: "Identitas Nasional" },
    { q: "demokrasi pancasila warga negara", label: "Demokrasi & Pancasila" }
  ]
};

function escapeQaHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildGoogleSearchQuery(topicText, courseValue) {
  const cleanTopic = (topicText || "").trim();
  const cleanCourse = courseValue && courseValue !== "all" ? courseValue.split("(")[0].trim() : "";
  if (cleanTopic && cleanCourse) {
    return `${cleanCourse} ${cleanTopic}`;
  }
  if (cleanTopic) {
    return `${cleanTopic} kuliah`;
  }
  if (cleanCourse) {
    return `${cleanCourse} materi kuliah penjelasan contoh soal`;
  }
  return "materi kuliah teknik elektro penjelasan contoh soal";
}

function openGoogleBroadSearch(topicText, courseValue) {
  const queryStr = buildGoogleSearchQuery(topicText, courseValue);
  const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(queryStr)}`;
  window.open(googleUrl, "_blank", "noopener,noreferrer");
  if (qaAnswerBox) {
    qaAnswerBox.innerHTML = `
      <div class="qa-result-card">
        <div class="qa-result-meta">
          <span>PENCARIAN GOOGLE DIBUKA</span>
          <span>${escapeQaHtml(courseValue && courseValue !== "all" ? courseValue : "Semua Matkul")}</span>
        </div>
        <div class="qa-result-title">Kueri: "${escapeQaHtml(queryStr)}"</div>
        <div class="qa-result-body">
          Hasil pencarian topik luas dibuka di tab Google baru. Jika tab terblokir oleh browser, klik tombol di bawah ini.
        </div>
        <div class="qa-result-actions">
          <a href="${escapeQaHtml(googleUrl)}" target="_blank" rel="noopener noreferrer" class="qa-google-link">Buka Hasil di Google</a>
        </div>
      </div>
    `;
  }
}

function buildQuickChipsForCourse(courseValue) {
  if (!qaQuickChipsBox) return;
  const list = COURSE_QUICK_CHIPS[courseValue] || COURSE_QUICK_CHIPS.all;
  qaQuickChipsBox.innerHTML = list.map(item =>
    `<button type="button" class="qa-chip" data-q="${escapeQaHtml(item.q)}">${escapeQaHtml(item.label)}</button>`
  ).join("");
  qaQuickChipsBox.querySelectorAll(".qa-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      const presetQ = chip.dataset.q || "";
      if (qaQuestionInput) qaQuestionInput.value = presetQ;
      openGoogleBroadSearch(presetQ, qaCourseFilter ? qaCourseFilter.value : "all");
    });
  });
}

if (qaAskBtn) {
  qaAskBtn.addEventListener("click", () => {
    openGoogleBroadSearch(qaQuestionInput?.value || "", qaCourseFilter ? qaCourseFilter.value : "all");
  });
}

if (qaQuestionInput) {
  qaQuestionInput.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      openGoogleBroadSearch(qaQuestionInput.value || "", qaCourseFilter ? qaCourseFilter.value : "all");
    }
  });
}

if (qaCourseFilter) {
  qaCourseFilter.addEventListener("change", () => {
    const chosenCourse = qaCourseFilter.value || "all";
    buildQuickChipsForCourse(chosenCourse);
  });
}

if (copyPromptForAiBtn) {
  copyPromptForAiBtn.addEventListener("click", () => {
    const topicText = (qaQuestionInput?.value || "").trim() || "konsep utama pertemuan ini";
    const courseVal = qaCourseFilter && qaCourseFilter.value !== "all" ? qaCourseFilter.value : "mata kuliah";
    const promptText = `Jelaskan secara jelas dan ringkas mengenai "${topicText}" pada ${courseVal}, sertakan definisi, rumus/kaidah penting, dan 1 contoh penerapan.`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(promptText).then(() => {
        showToast("Prompt disalin! Siap ditempel ke Gemini / AI lain");
      }).catch(() => {
        showToast("Gagal menyalin otomatis");
      });
    }
  });
}

buildQuickChipsForCourse(qaCourseFilter ? qaCourseFilter.value : "all");

// Salin Bukti Rekap Tontonan Video
const copyWatchProofBtn = document.getElementById("copyWatchProofBtn");
if (copyWatchProofBtn) {
  copyWatchProofBtn.addEventListener("click", async () => {
    if (!window.WatchTracker || typeof window.WatchTracker.copyProofSummary !== "function") {
      showToast("Bukti rekap belum tersedia.");
      return;
    }
    const ok = await window.WatchTracker.copyProofSummary();
    showToast(ok ? "Bukti rekap tontonan disalin!" : "Belum ada data tontonan untuk disalin.");
  });
}

document.getElementById("ttcInlineSaveBtn")?.addEventListener("click", () => {
  document.getElementById("ttcSaveLockBtn")?.click();
});
document.getElementById("ttcInlineEditBtn")?.addEventListener("click", () => {
  document.getElementById("ttcEditToggleBtn")?.click();
});
renderTomorrowSection();
updateAuthUI();
updateProgress();
renderCards();