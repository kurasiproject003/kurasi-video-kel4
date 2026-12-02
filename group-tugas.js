// grup-tugas.js - Modul Grup Kelas & 1 Admin Catat Tugas -> Satu Kelas Dapat Notif
import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  getFirestore,
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
  orderBy,
  onSnapshot,
  arrayUnion,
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

const app = getApps().length ? getApp() : initializeApp(FIREBASE_CONFIG);
const auth = getAuth(app);
const db = getFirestore(app);

let currentUser = null;
let myGroups = [];
let activeGroupId = localStorage.getItem("hcdt_active_group_id") || "";
let activeGroupTasks = [];
let unsubGroups = null;
let unsubTasks = null;
let isInitialTaskLoad = true;
let isGroupUiInjected = false;

function notifyToast(msg) {
  const toastEl = document.getElementById("toast");
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3200);
}

function generateGroupCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "ELK-";
  for (let i = 0; i < 4; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

function injectGroupUI() {
  if (isGroupUiInjected || document.getElementById("groupBar")) return;
  const appShell = document.querySelector(".app-shell");
  const authBar = document.querySelector(".auth-bar");
  const weeklyCard = document.querySelector(".weekly-card");
  if (!appShell || !authBar) return;

  isGroupUiInjected = true;

  // 1. Bar Status Grup di bawah Auth Bar
  const groupBar = document.createElement("div");
  groupBar.className = "group-bar";
  groupBar.id = "groupBar";
  groupBar.innerHTML = `
    <div class="group-status-info">
      <div class="group-title-row">
        <span id="activeGroupNameLabel">&#128101; Grup Kelas: Belum Memilih Grup</span>
        <span class="role-pill" id="activeGroupRoleBadge" style="display:none;">Anggota</span>
      </div>
      <div class="group-sub-row" id="activeGroupSubLabel">
        Masuk Google lalu buat atau gabung grup kelas untuk menerima info tugas otomatis
      </div>
    </div>
    <div class="group-bar-actions">
      <button type="button" class="btn-group-action" id="openGroupModalBtn">
        &#9881; Kelola Grup
      </button>
      <button type="button" class="btn-group-action primary" id="openAdminTaskModalBtn" style="display:none;">
        + Catat Tugas Kelas
      </button>
    </div>
  `;
  authBar.insertAdjacentElement("afterend", groupBar);

  // 2. Panel Daftar Tugas Kelas (muncul saat grup aktif)
  const classTasksPanel = document.createElement("section");
  classTasksPanel.className = "class-tasks-panel";
  classTasksPanel.id = "classTasksPanel";
  classTasksPanel.style.display = "none";
  classTasksPanel.innerHTML = `
    <div class="class-tasks-head">
      <h3>&#128226; Info &amp; Tugas Grup Kelas <span class="notif-badge" id="classTaskCountBadge">0</span></h3>
      <button type="button" class="ct-btn" id="copyGroupCodeBtn">&#128279; Salin Kode Grup</button>
    </div>
    <div class="class-task-list" id="classTaskList"></div>
  `;
  if (weeklyCard) {
    weeklyCard.insertAdjacentElement("beforebegin", classTasksPanel);
  } else {
    groupBar.insertAdjacentElement("afterend", classTasksPanel);
  }

  // 3. Modal Kelola Grup (Buat / Gabung / Pilih Grup)
  const groupModal = document.createElement("div");
  groupModal.className = "modal-backdrop";
  groupModal.id = "groupManageModal";
  groupModal.innerHTML = `
    <div class="modal">
      <h3>Kelola Grup Kelas</h3>
      <p>1 Admin mencatat tugas kuliah, seluruh anggota grup langsung mendapat notifikasi di portal.</p>

      <label>Grup yang Kamu Ikuti</label>
      <div id="myGroupsList" style="margin-bottom:12px;">
        <div style="font-size:12px; color:var(--text-muted);">Belum bergabung ke grup mana pun.</div>
      </div>

      <hr style="border:0; border-top:1px dashed var(--border); margin:12px 0;">

      <label for="joinGroupCodeInput">Gabung Grup dengan Kode Undangan</label>
      <div style="display:flex; gap:8px; margin-bottom:10px;">
        <input type="text" id="joinGroupCodeInput" placeholder="Contoh: ELK-8A2K" style="margin-bottom:0; text-transform:uppercase;">
        <button type="button" class="test-btn" id="submitJoinGroupBtn" style="white-space:nowrap;">Gabung</button>
      </div>

      <hr style="border:0; border-top:1px dashed var(--border); margin:12px 0;">

      <label for="newGroupNameInput">Atau Buat Grup Kelas Baru (Otomatis Jadi Admin)</label>
      <div style="display:flex; gap:8px; margin-bottom:10px;">
        <input type="text" id="newGroupNameInput" placeholder="Contoh: Teknik Elektro 01TPLE001" style="margin-bottom:0;">
        <button type="button" class="test-btn" id="submitCreateGroupBtn" style="white-space:nowrap;">Buat Grup</button>
      </div>

      <div class="modal-actions">
        <button type="button" class="mini-action" id="closeGroupModalBtn">Tutup</button>
      </div>
    </div>
  `;
  document.body.appendChild(groupModal);

  // 4. Modal Admin Catat Tugas Kelas
  const adminTaskModal = document.createElement("div");
  adminTaskModal.className = "modal-backdrop";
  adminTaskModal.id = "adminTaskModal";
  adminTaskModal.innerHTML = `
    <div class="modal">
      <h3>&#128226; Catat Tugas untuk Satu Kelas</h3>
      <p>Tugas ini akan langsung muncul dan mengirim notifikasi ke seluruh anggota grup aktif.</p>

      <label for="gtCourse">Mata Kuliah</label>
      <select id="gtCourse">
        <option value="Dasar Teknik Elektro">Dasar Teknik Elektro</option>
        <option value="Kalkulus Dasar">Kalkulus Dasar</option>
        <option value="Fisika">Fisika</option>
        <option value="Aljabar Linear">Aljabar Linear</option>
        <option value="Kimia">Kimia</option>
        <option value="Pemrograman Dasar">Pemrograman Dasar</option>
        <option value="Basic English for International Communication (BEIC)">Basic English (BEIC)</option>
        <option value="Bahasa Indonesia">Bahasa Indonesia</option>
        <option value="Pendidikan Kewarganegaraan (PKn)">Pendidikan Kewarganegaraan (PKn)</option>
      </select>

      <label for="gtCategory">Kategori</label>
      <select id="gtCategory">
        <option value="Tugas Mingguan">Tugas Mingguan</option>
        <option value="E-Learning">E-Learning</option>
        <option value="Project / Laporan">Project / Laporan</option>
        <option value="Praktikum">Praktikum</option>
        <option value="Presentasi">Presentasi</option>
        <option value="Kuis / Ujian">Kuis / Ujian</option>
      </select>

      <label for="gtTitle">Judul Tugas / Instruksi Singkat</label>
      <input type="text" id="gtTitle" placeholder="Contoh: Kerjakan Latihan Hukum Kirchhoff Soal 1-5">

      <label for="gtDeadline">Tenggat Waktu (Opsional)</label>
      <input type="text" id="gtDeadline" placeholder="Contoh: Kamis, 5 Des 2026 pukul 23.59 WIB">

      <label for="gtNote">Catatan Tambahan</label>
      <textarea id="gtNote" rows="2" placeholder="Keterangan pengumpulan atau link referensi..."></textarea>

      <div class="modal-actions">
        <button type="button" class="mini-action" id="closeAdminTaskModalBtn">Batal</button>
        <button type="button" class="test-btn" id="submitAdminTaskBtn">Kirim ke Kelas</button>
      </div>
    </div>
  `;
  document.body.appendChild(adminTaskModal);

  bindGroupEvents();
}

function getActiveGroup() {
  return myGroups.find(g => g.id === activeGroupId) || null;
}

function updateGroupHeaderUI() {
  const nameLabel = document.getElementById("activeGroupNameLabel");
  const subLabel = document.getElementById("activeGroupSubLabel");
  const roleBadge = document.getElementById("activeGroupRoleBadge");
  const adminBtn = document.getElementById("openAdminTaskModalBtn");
  const panel = document.getElementById("classTasksPanel");
  if (!nameLabel || !subLabel || !roleBadge || !adminBtn || !panel) return;

  if (!currentUser) {
    nameLabel.innerHTML = "&#128101; Grup Kelas: Mode Tamu";
    subLabel.textContent = "Masuk dengan akun Google untuk membuat atau bergabung ke grup kelas";
    roleBadge.style.display = "none";
    adminBtn.style.display = "none";
    panel.style.display = "none";
    return;
  }

  const grp = getActiveGroup();
  if (!grp) {
    nameLabel.innerHTML = "&#128101; Grup Kelas: Belum Memilih Grup";
    subLabel.textContent = `Kamu tergabung di ${myGroups.length} grup. Klik Kelola Grup untuk memilih/membuat.`;
    roleBadge.style.display = "none";
    adminBtn.style.display = "none";
    panel.style.display = "none";
    return;
  }

  const membersCount = Array.isArray(grp.members) ? grp.members.length : 0;
  const isAdmin = grp.adminUid === currentUser.uid;
  nameLabel.innerHTML = `&#128101; ${grp.name}`;
  subLabel.textContent = `Kode Grup: ${grp.code} • ${membersCount} Anggota • Admin: ${grp.adminName}`;
  roleBadge.style.display = "inline-block";
  roleBadge.textContent = isAdmin ? "Admin Kelas" : "Anggota";
  roleBadge.classList.toggle("admin", isAdmin);
  adminBtn.style.display = isAdmin ? "inline-flex" : "none";
  panel.style.display = "block";
}

function renderMyGroupsList() {
  const listEl = document.getElementById("myGroupsList");
  if (!listEl) return;

  if (!currentUser) {
    listEl.innerHTML = `<div style="font-size:12px; color:var(--text-muted);">Silakan Masuk dengan Google terlebih dahulu.</div>`;
    return;
  }

  if (myGroups.length === 0) {
    listEl.innerHTML = `<div style="font-size:12px; color:var(--text-muted);">Belum ada grup. Buat grup baru atau masukkan kode dari Admin kelas.</div>`;
    return;
  }

  listEl.innerHTML = myGroups.map(g => {
    const isSelected = g.id === activeGroupId;
    const isAdmin = g.adminUid === currentUser.uid;
    const membersCount = Array.isArray(g.members) ? g.members.length : 0;
    return `
      <div class="group-list-card ${isSelected ? "selected" : ""}">
        <div>
          <div style="font-size:13px; font-weight:800;">${g.name}</div>
          <div style="font-size:11px; color:var(--text-muted);">
            Kode: <b>${g.code}</b> &bull; ${isAdmin ? "Admin" : "Anggota"} (${membersCount} orang)
          </div>
        </div>
        <button type="button" class="ct-btn" data-select-group="${g.id}">
          ${isSelected ? "&#10004; Aktif" : "Pilih"}
        </button>
      </div>
    `;
  }).join("");
}

function renderClassTasks() {
  const listEl = document.getElementById("classTaskList");
  const badgeEl = document.getElementById("classTaskCountBadge");
  const grp = getActiveGroup();
  if (!listEl || !grp) return;

  if (badgeEl) badgeEl.textContent = String(activeGroupTasks.length);

  if (activeGroupTasks.length === 0) {
    listEl.innerHTML = `<div style="font-size:12px; color:var(--text-muted);">Belum ada tugas yang dicatat Admin grup ini.</div>`;
    return;
  }

  const isAdmin = Boolean(currentUser && grp.adminUid === currentUser.uid);

  listEl.innerHTML = activeGroupTasks.map((t, idx) => `
    <div class="class-task-item ${idx === 0 ? "is-new" : ""}">
      <div class="ct-meta">
        <span>${t.course} &bull; ${t.category}</span>
        <span>${t.deadline ? `&#9200; ${t.deadline}` : "Info Kelas"}</span>
      </div>
      <div class="ct-title">${t.title}</div>
      ${t.note ? `<div class="ct-note">${t.note}</div>` : ""}
      <div class="ct-actions">
        <button type="button" class="ct-btn" data-copy-gtask="${t.id}">&#10003; Salin ke Google Tasks</button>
        <button type="button" class="ct-btn" data-share-gtask="${t.id}">&#128172; Share WA</button>
        ${isAdmin ? `<button type="button" class="ct-btn del" data-del-gtask="${t.id}">Hapus</button>` : ""}
      </div>
    </div>
  `).join("");
}

function listenGroupTasks(groupId) {
  if (unsubTasks) {
    unsubTasks();
    unsubTasks = null;
  }
  activeGroupTasks = [];
  isInitialTaskLoad = true;
  if (!groupId) {
    renderClassTasks();
    return;
  }

  const qTasks = query(
    collection(db, "study_groups", groupId, "tasks"),
    orderBy("createdAt", "desc")
  );

  unsubTasks = onSnapshot(qTasks, snapshot => {
    const prevTopId = activeGroupTasks[0]?.id;
    activeGroupTasks = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));

    if (!isInitialTaskLoad && activeGroupTasks.length > 0 && activeGroupTasks[0].id !== prevTopId) {
      const newest = activeGroupTasks[0];
      notifyToast(`📢 Tugas Baru (${newest.course}): ${newest.title}`);
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification(`Tugas Baru • ${newest.course}`, {
          body: `${newest.title}${newest.deadline ? ` (${newest.deadline})` : ""}`
        });
      }
    }

    isInitialTaskLoad = false;
    renderClassTasks();
  });
}

function setActiveGroup(groupId) {
  if (activeGroupId === groupId && unsubTasks) {
    updateGroupHeaderUI();
    renderMyGroupsList();
    return;
  }
  activeGroupId = groupId;
  localStorage.setItem("hcdt_active_group_id", groupId);
  updateGroupHeaderUI();
  renderMyGroupsList();
  listenGroupTasks(groupId);
}

function listenUserGroups(uid) {
  if (unsubGroups) {
    unsubGroups();
    unsubGroups = null;
  }
  myGroups = [];
  if (!uid) {
    if (unsubTasks) {
      unsubTasks();
      unsubTasks = null;
    }
    activeGroupTasks = [];
    updateGroupHeaderUI();
    renderMyGroupsList();
    return;
  }

  const qGroups = query(
    collection(db, "study_groups"),
    where("members", "array-contains", uid)
  );

  unsubGroups = onSnapshot(qGroups, snapshot => {
    myGroups = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
    let nextActiveId = activeGroupId;
    if (myGroups.length > 0 && !myGroups.some(g => g.id === activeGroupId)) {
      nextActiveId = myGroups[0].id;
    } else if (myGroups.length === 0) {
      nextActiveId = "";
    }

    const groupChanged = nextActiveId !== activeGroupId;
    activeGroupId = nextActiveId;
    localStorage.setItem("hcdt_active_group_id", activeGroupId);

    updateGroupHeaderUI();
    renderMyGroupsList();

    if (groupChanged || !unsubTasks) {
      listenGroupTasks(activeGroupId);
    }
  });
}

function bindGroupEvents() {
  const groupModal = document.getElementById("groupManageModal");
  const adminTaskModal = document.getElementById("adminTaskModal");
  const myGroupsListEl = document.getElementById("myGroupsList");
  const classTaskListEl = document.getElementById("classTaskList");

  if (myGroupsListEl) {
    myGroupsListEl.addEventListener("click", e => {
      const selectBtn = e.target.closest("[data-select-group]");
      if (!selectBtn) return;
      setActiveGroup(selectBtn.dataset.selectGroup);
      if (groupModal) groupModal.classList.remove("open");
    });
  }

  if (classTaskListEl) {
    classTaskListEl.addEventListener("click", async e => {
      const grp = getActiveGroup();
      if (!grp) return;

      const copyBtn = e.target.closest("[data-copy-gtask]");
      if (copyBtn) {
        const task = activeGroupTasks.find(x => x.id === copyBtn.dataset.copyGtask);
        if (!task) return;
        const text = `[${task.course}] (${task.category}) ${task.title}${task.deadline ? ` | Tenggat: ${task.deadline}` : ""} — Grup ${grp.name}`;
        try {
          await navigator.clipboard.writeText(text);
        } catch (_) {}
        notifyToast("Tugas kelas disalin! Buka Google Tasks...");
        window.open("https://tasks.google.com/", "_blank", "noopener,noreferrer");
        return;
      }

      const shareBtn = e.target.closest("[data-share-gtask]");
      if (shareBtn) {
        const task = activeGroupTasks.find(x => x.id === shareBtn.dataset.shareGtask);
        if (!task) return;
        const msg =
          `📢 *Info Tugas Kelas (${grp.name})*\n` +
          `Mata Kuliah: *${task.course}*\n` +
          `Kategori: ${task.category}\n` +
          `Tugas: *${task.title}*\n` +
          (task.deadline ? `Tenggat: *${task.deadline}*\n` : "") +
          (task.note ? `Catatan: ${task.note}\n` : "") +
          `Portal: ${window.location.href}`;
        window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
        return;
      }

      const delBtn = e.target.closest("[data-del-gtask]");
      if (delBtn) {
        try {
          await deleteDoc(doc(db, "study_groups", grp.id, "tasks", delBtn.dataset.delGtask));
          notifyToast("Tugas kelas dihapus");
        } catch (err) {
          notifyToast("Gagal menghapus tugas");
        }
      }
    });
  }

  document.getElementById("openGroupModalBtn").addEventListener("click", () => {
    if (!currentUser) {
      notifyToast("Silakan Masuk dengan Google dulu!");
      return;
    }
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission().catch(() => {});
    }
    renderMyGroupsList();
    groupModal.classList.add("open");
  });

  document.getElementById("closeGroupModalBtn").addEventListener("click", () => {
    groupModal.classList.remove("open");
  });

  groupModal.addEventListener("click", e => {
    if (e.target === groupModal) groupModal.classList.remove("open");
  });

  document.getElementById("submitCreateGroupBtn").addEventListener("click", async () => {
    if (!currentUser) return notifyToast("Masuk dengan Google dulu!");
    const name = document.getElementById("newGroupNameInput").value.trim();
    if (!name) return notifyToast("Isi nama grup kelas terlebih dahulu!");

    const code = generateGroupCode();
    try {
      const docRef = await addDoc(collection(db, "study_groups"), {
        name,
        code,
        adminUid: currentUser.uid,
        adminName: currentUser.displayName || "Admin Kelas",
        members: [currentUser.uid],
        createdAt: serverTimestamp()
      });
      document.getElementById("newGroupNameInput").value = "";
      setActiveGroup(docRef.id);
      groupModal.classList.remove("open");
      notifyToast(`Grup dibuat! Kode undangan: ${code}`);
    } catch (err) {
      notifyToast("Gagal membuat grup, periksa Firestore Rules");
    }
  });

  document.getElementById("submitJoinGroupBtn").addEventListener("click", async () => {
    if (!currentUser) return notifyToast("Masuk dengan Google dulu!");
    const rawCode = document.getElementById("joinGroupCodeInput").value.trim().toUpperCase();
    if (!rawCode) return notifyToast("Masukkan kode grup!");

    try {
      const qFind = query(collection(db, "study_groups"), where("code", "==", rawCode));
      const snap = await getDocs(qFind);
      if (snap.empty) {
        notifyToast("Kode grup tidak ditemukan!");
        return;
      }
      const targetDoc = snap.docs[0];
      await updateDoc(doc(db, "study_groups", targetDoc.id), {
        members: arrayUnion(currentUser.uid)
      });
      document.getElementById("joinGroupCodeInput").value = "";
      setActiveGroup(targetDoc.id);
      groupModal.classList.remove("open");
      notifyToast(`Berhasil bergabung ke ${targetDoc.data().name}!`);
    } catch (err) {
      notifyToast("Gagal bergabung ke grup");
    }
  });

  document.getElementById("copyGroupCodeBtn").addEventListener("click", () => {
    const grp = getActiveGroup();
    if (!grp) return;
    const inviteText = `Gabung grup kelas *${grp.name}* di Portal Kurasi Video UNPAM pakai kode: *${grp.code}*\nLink: ${window.location.href}`;
    navigator.clipboard.writeText(inviteText).then(() => {
      notifyToast(`Kode ${grp.code} disalin!`);
    });
  });

  document.getElementById("openAdminTaskModalBtn").addEventListener("click", () => {
    const grp = getActiveGroup();
    if (!grp || !currentUser || grp.adminUid !== currentUser.uid) {
      notifyToast("Hanya Admin grup yang dapat mencatat tugas kelas.");
      return;
    }
    adminTaskModal.classList.add("open");
  });

  document.getElementById("closeAdminTaskModalBtn").addEventListener("click", () => {
    adminTaskModal.classList.remove("open");
  });

  adminTaskModal.addEventListener("click", e => {
    if (e.target === adminTaskModal) adminTaskModal.classList.remove("open");
  });

  document.getElementById("submitAdminTaskBtn").addEventListener("click", async () => {
    const grp = getActiveGroup();
    if (!grp || !currentUser || grp.adminUid !== currentUser.uid) return;

    const course = document.getElementById("gtCourse").value;
    const category = document.getElementById("gtCategory").value;
    const title = document.getElementById("gtTitle").value.trim();
    const deadline = document.getElementById("gtDeadline").value.trim();
    const note = document.getElementById("gtNote").value.trim();

    if (!title) {
      notifyToast("Judul tugas wajib diisi!");
      return;
    }

    try {
      await addDoc(collection(db, "study_groups", grp.id, "tasks"), {
        course,
        category,
        title,
        deadline,
        note,
        createdBy: currentUser.uid,
        createdByName: currentUser.displayName || "Admin",
        createdAt: serverTimestamp()
      });
      document.getElementById("gtTitle").value = "";
      document.getElementById("gtDeadline").value = "";
      document.getElementById("gtNote").value = "";
      adminTaskModal.classList.remove("open");
      notifyToast("Tugas terkirim ke seluruh anggota grup!");
    } catch (err) {
      notifyToast("Gagal mengirim tugas kelas");
    }
  });
}

injectGroupUI();

onAuthStateChanged(auth, user => {
  currentUser = user;
  listenUserGroups(user ? user.uid : null);
});
