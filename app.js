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

// Firebase Setup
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

// Weekly Tasks Persistence & Custom Task -> Google Tasks
const weeklyCardEl = document.getElementById("weeklyCard");
const weeklyToggleBtn = document.getElementById("weeklyToggleBtn");
const weeklyToggleLabel = document.getElementById("weeklyToggleLabel");

function setWeeklyCollapsed(collapsed) {
  weeklyCardEl.classList.toggle("collapsed", collapsed);
  weeklyToggleBtn.setAttribute("aria-expanded", String(!collapsed));
  weeklyToggleLabel.textContent = collapsed ? "Buka" : "Sembunyikan";
  localStorage.setItem("hcdt_weekly_collapsed", collapsed ? "1" : "0");
}

const savedWeeklyCollapsed = localStorage.getItem("hcdt_weekly_collapsed");
setWeeklyCollapsed(savedWeeklyCollapsed === null ? true : savedWeeklyCollapsed === "1");

weeklyToggleBtn.addEventListener("click", () => {
  const isCurrentlyCollapsed = weeklyCardEl.classList.contains("collapsed");
  setWeeklyCollapsed(!isCurrentlyCollapsed);
});

const customTaskCourseEl = document.getElementById("customTaskCourse");
const customTaskNoteEl = document.getElementById("customTaskNote");

customTaskCourseEl.value = localStorage.getItem("hcdt_custom_task_course") || "";
customTaskNoteEl.value = localStorage.getItem("hcdt_custom_task_note") || "";

const catChipBtns = document.querySelectorAll(".task-cat-chip");

function syncCategoryChipActiveState() {
  const val = customTaskNoteEl.value;
  catChipBtns.forEach(btn => {
    btn.classList.toggle("active", val.includes(btn.dataset.prefix.trim()));
  });
}

catChipBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const prefix = btn.dataset.prefix;
    const trimmedPrefix = prefix.trim();
    const currentVal = customTaskNoteEl.value;
    if (currentVal.includes(trimmedPrefix)) {
      const escaped = trimmedPrefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const nextVal = currentVal
        .replace(new RegExp(`\\s*${escaped}\\s*`, "g"), " ")
        .replace(/^\s+|\s+$/g, "")
        .replace(/\s{2,}/g, " ");
      customTaskNoteEl.value = nextVal;
    } else {
      customTaskNoteEl.value = prefix + currentVal;
    }
    localStorage.setItem("hcdt_custom_task_note", customTaskNoteEl.value);
    syncCategoryChipActiveState();
    customTaskNoteEl.focus();
  });
});

const coursePickBtns = document.querySelectorAll(".course-inline-chip");

function syncCourseChipActiveState() {
  const val = customTaskCourseEl.value.trim().toLowerCase();
  coursePickBtns.forEach(btn => {
    btn.classList.toggle("active", Boolean(val) && btn.dataset.course.toLowerCase() === val);
  });
}

coursePickBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    customTaskCourseEl.value = btn.dataset.course;
    localStorage.setItem("hcdt_custom_task_course", customTaskCourseEl.value);
    syncCourseChipActiveState();
  });
});

customTaskCourseEl.addEventListener("input", () => {
  localStorage.setItem("hcdt_custom_task_course", customTaskCourseEl.value);
  syncCourseChipActiveState();
});
syncCourseChipActiveState();

customTaskNoteEl.addEventListener("input", () => {
  localStorage.setItem("hcdt_custom_task_note", customTaskNoteEl.value);
  syncCategoryChipActiveState();
});
syncCategoryChipActiveState();

function buildWeeklyTaskText() {
  const matkul = customTaskCourseEl.value.trim();
  const catatan = customTaskNoteEl.value.trim();
  if (matkul && catatan) {
    return `[${matkul}] ${catatan} — Portal Kurasi Kel. 4 (${window.location.href})`;
  }
  if (matkul) {
    return `[${matkul}] Tonton video kurasi & selesaikan tugas pekan ini — ${window.location.href}`;
  }
  if (catatan) {
    return `${catatan} — Portal Kurasi Kel. 4 (${window.location.href})`;
  }
  return `Pengingat Mingguan Portal Kurasi Kuliah (Kel. 4): Cek update video materi pekan ini & kerjakan tugas kuliah — ${window.location.href}`;
}

document.querySelectorAll(".weekly-cb").forEach(cb => {
  const key = "hcdt_weekly_" + cb.dataset.wid;
  cb.checked = localStorage.getItem(key) === "true";
  cb.addEventListener("change", () => localStorage.setItem(key, cb.checked));
});

document.getElementById("syncGoogleTasksBtn").addEventListener("click", () => {
  const teks = buildWeeklyTaskText();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(teks).catch(() => {});
  }
  showToast("Tugas disalin! Tinggal tempel di Google Tasks");
  window.open("https://tasks.google.com/", "_blank", "noopener,noreferrer");
});

document.getElementById("copyWeeklyTaskBtn").addEventListener("click", () => {
  const teks = buildWeeklyTaskText();
  navigator.clipboard.writeText(teks).then(() => {
    showToast("Teks pengingat tugas disalin!");
  });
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
let videoMinimized = false;

const pvbEl = document.getElementById("persistentVideoBar");
const pvbTitleEl = document.getElementById("pvbTitle");
const pvbYtLinkEl = document.getElementById("pvbYtLink");
const pvbVideoSlotEl = document.getElementById("pvbVideoSlot");
const pvbMinBtn = document.getElementById("pvbMinBtn");
const pvbDockBtn = document.getElementById("pvbDockBtn");
const pvbCloseBtn = document.getElementById("pvbCloseBtn");

function injectUniversalMinimizeStyles() {
  if (document.getElementById("universalMinimizeStyle")) return;
  const style = document.createElement("style");
  style.id = "universalMinimizeStyle";
  style.textContent = `
    #persistentVideoBar.active.is-minimized {
      max-height: 76px;
      padding: 8px 10px;
      overflow: hidden;
    }
    #persistentVideoBar.active.is-minimized .pvb-video-wrap,
    #persistentVideoBar.active.is-minimized #pvbVideoSlot,
    #persistentVideoBar.active.is-minimized iframe {
      display: none !important;
    }
    .card-inline-min-btn {
      margin-left: auto;
      padding: 4px 10px;
      border-radius: 8px;
      border: 1px solid var(--border, rgba(148, 163, 184, 0.35));
      background: var(--surface-2, rgba(30, 41, 59, 0.85));
      color: inherit;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }
    .card-inline-min-btn:hover {
      opacity: 0.9;
    }
  `;
  document.head.appendChild(style);
}

function syncPvbMinimizeUI() {
  if (!pvbEl) return;
  pvbEl.classList.toggle("is-minimized", videoMinimized);
  if (pvbMinBtn) {
    pvbMinBtn.style.display = "inline-flex";
    pvbMinBtn.textContent = videoMinimized ? "Perbesar" : "Minimize";
    pvbMinBtn.setAttribute("aria-pressed", String(videoMinimized));
  }
}

function ensureCardMinimizeButton(cardSlot) {
  if (!cardSlot) return;
  const box = cardSlot.closest(".video-box");
  if (!box) return;
  let btn = box.querySelector(".card-inline-min-btn");
  if (!btn) {
    btn = document.createElement("button");
    btn.type = "button";
    btn.className = "card-inline-min-btn";
    btn.textContent = "Minimize";
    btn.title = "Perkecil video ke bar ringkas";
    btn.addEventListener("click", e => {
      e.preventDefault();
      e.stopPropagation();
      if (!activeVideoModuleId) return;
      videoDockedInCard = false;
      videoMinimized = true;
      renderCards();
    });
    const topbar = box.querySelector(".video-topbar");
    if (topbar) {
      topbar.appendChild(btn);
    } else {
      box.prepend(btn);
    }
  }
}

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

function placeVideoPlayer(item) {
  if (!item || !item.ytId) {
    videoMinimized = false;
    syncPvbMinimizeUI();
    pvbEl.classList.remove("active");
    pvbVideoSlotEl.innerHTML = "";
    return;
  }
  const iframe = ensureVideoIframe(item.ytId, item.title);
  pvbTitleEl.textContent = `${item.course} • ${item.title}`;
  pvbYtLinkEl.href = `https://www.youtube.com/watch?v=${item.ytId}`;

  const cardSlot = videoDockedInCard ? document.getElementById(`card-video-slot-${item.id}`) : null;
  if (cardSlot) {
    videoMinimized = false;
    syncPvbMinimizeUI();
    pvbEl.classList.remove("active");
    if (iframe.parentElement !== cardSlot) {
      cardSlot.innerHTML = "";
      cardSlot.appendChild(iframe);
    }
    ensureCardMinimizeButton(cardSlot);
    pvbDockBtn.textContent = "Sematan Atas";
  } else {
    pvbEl.classList.add("active");
    syncPvbMinimizeUI();
    if (iframe.parentElement !== pvbVideoSlotEl) {
      pvbVideoSlotEl.innerHTML = "";
      pvbVideoSlotEl.appendChild(iframe);
    }
    pvbDockBtn.textContent = "Pindah ke Kartu";
  }
}

function handleMinimizeToggle() {
  if (!activeVideoModuleId) return;
  if (videoDockedInCard) {
    videoDockedInCard = false;
    videoMinimized = true;
    renderCards();
    return;
  }
  videoMinimized = !videoMinimized;
  syncPvbMinimizeUI();
}

if (pvbMinBtn) {
  pvbMinBtn.addEventListener("click", handleMinimizeToggle);
}

pvbDockBtn.addEventListener("click", () => {
  videoDockedInCard = !videoDockedInCard;
  videoMinimized = false;
  syncPvbMinimizeUI();
  if (activeVideoModuleId) {
    openPanels[activeVideoModuleId] = videoDockedInCard ? "video" : (openPanels[activeVideoModuleId] || "terms");
  }
  renderCards();
});

pvbCloseBtn.addEventListener("click", () => {
  activeVideoModuleId = null;
  videoDockedInCard = false;
  videoMinimized = false;
  syncPvbMinimizeUI();
  pvbEl.classList.remove("active");
  pvbVideoSlotEl.innerHTML = "";
  renderCards();
});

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
              <a href="https://www.youtube.com/watch?v=${item.ytId}" target="_blank" rel="noopener noreferrer" class="ext-yt-link">${SVG_ICONS.external} Buka di YouTube</a>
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

window.toggleDrawer = function(id, tabName) {
  const item = getAllModules().find(m => m.id === id);
  if (tabName === "video") {
    if (activeVideoModuleId === id && openPanels[id] === "video") {
      openPanels[id] = null;
      videoDockedInCard = false;
      videoMinimized = false;
    } else {
      activeVideoModuleId = id;
      videoDockedInCard = true;
      videoMinimized = false;
      openPanels[id] = "video";
      focusedTopicId = id;
    }
    renderCards();
    if (focusedTopicId === id) {
      scrollToCardsSection();
    }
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

// Konfirmasi keamanan sebelum menghapus grup / video agar tidak terhapus tidak sengaja
document.addEventListener("click", function(e) {
  const btn = e.target.closest("button, a, [role='button']");
  if (!btn) return;
  if (btn.dataset.confirmedDelete === "1") {
    delete btn.dataset.confirmedDelete;
    return;
  }
  const text = (btn.textContent || "").trim().toLowerCase();
  const aria = (btn.getAttribute("aria-label") || btn.title || "").toLowerCase();
  const cls = (btn.className || "").toString().toLowerCase();

  const isGroupContext = Boolean(btn.closest("[id*='group'], [class*='group'], [id*='grup'], [class*='grup']"));
  const isDeleteBtn =
    cls.includes("del-custom-btn") ||
    text === "hapus" ||
    text === "hapus grup" ||
    text === "hapus group" ||
    aria.includes("hapus");

  if (isDeleteBtn) {
    e.preventDefault();
    e.stopImmediatePropagation();
    const promptMsg = isGroupContext
      ? "Yakin menghapus group ini? Data tugas di dalamnya akan ikut terhapus."
      : "Yakin ingin menghapus item ini?";
    if (window.confirm(promptMsg)) {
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

// Interaksi Panduan Slide 2 & Slide 3 (tanpa subyek orang pertama)
const mascotKhusnulImg = document.getElementById("mascotKhusnulImg");
const animeBubbleBtn = document.getElementById("animeBubbleBtn");
const khusnulLines = [
  "Pilih mata kuliah lewat kolom pencarian di atas, lalu pelajari video berdampingan dengan ringkasan konsep dan glosarium istilah.",
  "Tips belajar efektif: buka tab Ringkasan atau Istilah saat video diputar agar pemutar tetap aktif di bagian atas layar."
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
  "Kelola jadwal tugas mingguan langsung ke Google Tasks dan tambahkan referensi video pilihan untuk memperkaya materi kelas.",
  "Tips produktivitas: gunakan label mata kuliah dan kategori tugas agar format salinan ke Google Tasks tersusun rapi."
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

(function enableDraggableMinimizedVideoBar() {
  const bar = document.getElementById("persistentVideoBar");
  if (!bar) return;

  const styleId = "draggableMinimizedBarStyleV2";
  const oldStyle = document.getElementById("draggableMinimizedBarStyle");
  if (oldStyle) oldStyle.remove();

  if (!document.getElementById(styleId)) {
    const st = document.createElement("style");
    st.id = styleId;
    st.textContent = `
      #persistentVideoBar.active.is-minimized {
        position: fixed !important;
        max-height: none !important;
        overflow: visible !important;
        z-index: 9999 !important;
        margin: 0 !important;
      }
      #persistentVideoBar.active.is-minimized.is-dragging {
        transition: none !important;
        user-select: none !important;
        -webkit-user-select: none !important;
      }
      #persistentVideoBar.active.is-minimized .pvb-header {
        cursor: grab;
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
      }
      #persistentVideoBar.active.is-minimized.is-dragging .pvb-header {
        cursor: grabbing;
      }
    `;
    document.head.appendChild(st);
  }

  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let origLeft = 0;
  let origTop = 0;

  function isMinimizedActive() {
    return bar.classList.contains("active") && bar.classList.contains("is-minimized");
  }

  function resetFloatingPosition() {
    bar.classList.remove("is-dragging");
    bar.style.removeProperty("left");
    bar.style.removeProperty("top");
    bar.style.removeProperty("right");
    bar.style.removeProperty("bottom");
    bar.style.removeProperty("transform");
    bar.style.removeProperty("touch-action");
  }

  function clampPosition(left, top) {
    const pad = 4;
    const rect = bar.getBoundingClientRect();
    const w = Math.min(rect.width || 280, window.innerWidth - pad * 2);
    const h = Math.min(rect.height || 56, window.innerHeight - pad * 2);
    const maxLeft = Math.max(pad, window.innerWidth - w - pad);
    const maxTop = Math.max(pad, window.innerHeight - h - pad);

    return {
      left: Math.min(Math.max(pad, left), maxLeft),
      top: Math.min(Math.max(pad, top), maxTop)
    };
  }

  function applyPosition(left, top) {
    const clamped = clampPosition(left, top);
    bar.style.setProperty("right", "auto", "important");
    bar.style.setProperty("bottom", "auto", "important");
    bar.style.setProperty("transform", "none", "important");
    bar.style.setProperty("left", `${clamped.left}px`, "important");
    bar.style.setProperty("top", `${clamped.top}px`, "important");
  }

  function onPointerDown(e) {
    if (!isMinimizedActive()) return;
    if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
    if (e.target.closest("button, a, input, select, textarea")) return;

    const headerEl = bar.querySelector(".pvb-header");
    if (headerEl && !headerEl.contains(e.target)) return;

    const rect = bar.getBoundingClientRect();
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    origLeft = rect.left;
    origTop = rect.top;

    bar.classList.add("is-dragging");
    bar.style.setProperty("touch-action", "none", "important");
    applyPosition(origLeft, origTop);

    try { bar.setPointerCapture(e.pointerId); } catch (_) {}
  }

  function onPointerMove(e) {
    if (!isDragging || !isMinimizedActive()) return;
    if (e.cancelable) e.preventDefault();
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    applyPosition(origLeft + dx, origTop + dy);
  }

  function onPointerUp(e) {
    if (!isDragging) return;
    isDragging = false;
    bar.classList.remove("is-dragging");
    bar.style.removeProperty("touch-action");
    try {
      if (e && e.pointerId !== undefined) bar.releasePointerCapture(e.pointerId);
    } catch (_) {}
  }

  bar.addEventListener("pointerdown", onPointerDown, { passive: true });
  window.addEventListener("pointermove", onPointerMove, { passive: false });
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("pointercancel", onPointerUp);

  const observer = new MutationObserver(() => {
    if (!isMinimizedActive()) {
      isDragging = false;
      resetFloatingPosition();
    } else if (bar.style.left) {
      applyPosition(parseFloat(bar.style.left) || 0, parseFloat(bar.style.top) || 0);
    }
  });

  observer.observe(bar, { attributes: true, attributeFilter: ["class"] });

  window.addEventListener("resize", () => {
    if (!isMinimizedActive() || !bar.style.left) return;
    applyPosition(parseFloat(bar.style.left) || 0, parseFloat(bar.style.top) || 0);
  });
})();

injectUniversalMinimizeStyles();
updateAuthUI();
updateProgress();
renderCards();

