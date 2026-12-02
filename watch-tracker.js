// watch-tracker.js — Pemantau Durasi, Skip-Skip, Bukti Rekap & Ajakan Login Video
(() => {
  const STORAGE_KEY = "hcdt_watch_history_v1";
  const STUDIED_KEY = "hcdt_studied_ids";
  const PROMPT_SEEN_KEY = "hcdt_login_prompt_seen_v1";
  const PROMPT_AFTER_VIDEOS = 2; // Muncul setelah menutup/menyelesaikan N video (mode tamu)
  const SKIP_JUMP_THRESHOLD_SEC = 4.5; // Lompatan > 4.5 detik dihitung skip

  let historyMap = {};
  try {
    historyMap = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch (_) {
    historyMap = {};
  }

  let ytPlayer = null;
  let apiReadyCallbacks = [];
  let isApiLoading = false;
  let pollTimer = null;
  let isApplyingPlayer = false;
  let isSyncingBadges = false;
  let saveTimer = null;

  let sessionState = {
    moduleId: null,
    ytId: null,
    title: "",
    course: "",
    hostContainer: null,
    lastTickTime: null,
    prevPlayerSec: 0,
    hadSkipInSession: false,
    countedClosure: false
  };

  let guestClosedOrCompletedCount = 0;
  let promptModalEl = null;

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getStudiedSet() {
    try {
      const arr = JSON.parse(localStorage.getItem(STUDIED_KEY) || "[]");
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (_) {
      return new Set();
    }
  }

  function saveHistory() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(historyMap));
    } catch (_) {}
  }

  function scheduleSaveHistory() {
    if (saveTimer) return;
    saveTimer = setTimeout(() => {
      saveTimer = null;
      saveHistory();
    }, 1500);
  }

  function formatDuration(sec) {
    const total = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function getEntry(moduleId, meta = {}) {
    if (!historyMap[moduleId]) {
      historyMap[moduleId] = {
        moduleId,
        ytId: meta.ytId || "",
        title: meta.title || moduleId,
        course: meta.course || "",
        durationSec: 0,
        watchedSec: 0,
        lastPositionSec: 0,
        coveragePct: 0,
        skipCount: 0,
        skipLogs: [],
        completed: false,
        updatedAt: Date.now()
      };
    } else {
      if (meta.ytId) historyMap[moduleId].ytId = meta.ytId;
      if (meta.title) historyMap[moduleId].title = meta.title;
      if (meta.course) historyMap[moduleId].course = meta.course;
    }
    return historyMap[moduleId];
  }

  function recomputeCoverage(entry) {
    if (entry.durationSec > 0) {
      entry.coveragePct = Math.min(100, Math.round((entry.watchedSec / entry.durationSec) * 100));
    } else {
      entry.coveragePct = entry.watchedSec > 0 ? 1 : 0;
    }
  }

  function loadYouTubeApi(onReady) {
    if (window.YT && typeof window.YT.Player === "function") {
      onReady();
      return;
    }
    apiReadyCallbacks.push(onReady);

    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () {
      if (typeof prevCallback === "function") {
        try { prevCallback(); } catch (_) {}
      }
      const list = apiReadyCallbacks.splice(0, apiReadyCallbacks.length);
      list.forEach((fn) => {
        try { fn(); } catch (_) {}
      });
    };

    if (!isApiLoading && !document.querySelector('script[src*="youtube.com/iframe_api"]')) {
      isApiLoading = true;
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.async = true;
      document.head.appendChild(tag);
    }
  }

  function stopPolling() {
    if (pollTimer) {
      clearInterval(pollTimer);
      pollTimer = null;
    }
  }

  function destroyCurrentPlayer() {
    stopPolling();
    if (ytPlayer && typeof ytPlayer.destroy === "function") {
      try {
        ytPlayer.destroy();
      } catch (_) {}
    }
    ytPlayer = null;
  }

  function flushSession(reason = "pause", isCompleted = false) {
    if (!sessionState.moduleId) return;
    const entry = getEntry(sessionState.moduleId, {
      ytId: sessionState.ytId,
      title: sessionState.title,
      course: sessionState.course
    });

    if (ytPlayer && typeof ytPlayer.getCurrentTime === "function") {
      try {
        const cur = Number(ytPlayer.getCurrentTime() || 0);
        if (Number.isFinite(cur) && cur >= 0) entry.lastPositionSec = Math.floor(cur);
        const dur = typeof ytPlayer.getDuration === "function" ? Number(ytPlayer.getDuration() || 0) : 0;
        if (Number.isFinite(dur) && dur > 0) entry.durationSec = Math.floor(dur);
      } catch (_) {}
    }

    if (isCompleted || entry.coveragePct >= 80) {
      entry.completed = true;
    }
    recomputeCoverage(entry);
    entry.updatedAt = Date.now();
    saveHistory();
    renderBadgesOnCards();
    renderHistorySummaryPanel();

    if ((reason === "close" || reason === "ended") && !sessionState.countedClosure) {
      sessionState.countedClosure = true;
      maybePromptGuestLogin(entry);
    }
  }

  function recordJumpIfNeeded(entry, curSec, elapsedWallSec) {
    const deltaPlayerSec = curSec - sessionState.prevPlayerSec;
    const expectedJump = sessionState.lastTickTime !== null ? elapsedWallSec : 0;
    if (
      Math.abs(deltaPlayerSec - expectedJump) > SKIP_JUMP_THRESHOLD_SEC &&
      Math.abs(deltaPlayerSec) > SKIP_JUMP_THRESHOLD_SEC
    ) {
      entry.skipCount += 1;
      sessionState.hadSkipInSession = true;
      entry.skipLogs.push({
        fromSec: Math.max(0, Math.floor(sessionState.prevPlayerSec)),
        toSec: Math.max(0, Math.floor(curSec)),
        direction: deltaPlayerSec > 0 ? "maju" : "mundur",
        at: new Date().toISOString()
      });
      if (entry.skipLogs.length > 30) entry.skipLogs.shift();
    }
  }

  function startPolling() {
    stopPolling();
    pollTimer = setInterval(() => {
      if (!sessionState.moduleId || !ytPlayer) return;
      if (document.hidden) {
        sessionState.lastTickTime = null;
        return;
      }

      let state = -1;
      try {
        state = ytPlayer.getPlayerState();
      } catch (_) {
        return;
      }

      const now = Date.now();
      const YT_PLAYING = (window.YT && window.YT.PlayerState && window.YT.PlayerState.PLAYING) || 1;

      if (state !== YT_PLAYING) {
        sessionState.lastTickTime = null;
        return;
      }

      let curSec = 0;
      let durSec = 0;
      try {
        curSec = Number(ytPlayer.getCurrentTime() || 0);
        durSec = typeof ytPlayer.getDuration === "function" ? Number(ytPlayer.getDuration() || 0) : 0;
      } catch (_) {
        return;
      }

      if (!Number.isFinite(curSec) || curSec < 0) return;

      const entry = getEntry(sessionState.moduleId, {
        ytId: sessionState.ytId,
        title: sessionState.title,
        course: sessionState.course
      });

      if (Number.isFinite(durSec) && durSec > 0) entry.durationSec = Math.floor(durSec);

      if (sessionState.lastTickTime !== null) {
        const elapsedWallSec = (now - sessionState.lastTickTime) / 1000;
        const deltaPlayerSec = curSec - sessionState.prevPlayerSec;

        recordJumpIfNeeded(entry, curSec, elapsedWallSec);

        if (elapsedWallSec > 0 && elapsedWallSec <= 5 && deltaPlayerSec >= 0 && deltaPlayerSec <= 6) {
          entry.watchedSec += Math.min(elapsedWallSec, Math.max(0.2, deltaPlayerSec));
        }
      }

      entry.lastPositionSec = Math.floor(curSec);
      recomputeCoverage(entry);
      if (entry.coveragePct >= 80) entry.completed = true;
      entry.updatedAt = now;

      sessionState.lastTickTime = now;
      sessionState.prevPlayerSec = curSec;

      scheduleSaveHistory();
      renderBadgesOnCards();
    }, 1000);
  }

  function isGuestUser() {
    const logoutBtn = document.getElementById("googleLogoutBtn");
    if (logoutBtn && getComputedStyle(logoutBtn).display !== "none") {
      return false;
    }
    return true;
  }

  function triggerGoogleLoginFromApp() {
    const loginBtn = document.getElementById("googleLoginBtn");
    if (loginBtn) {
      loginBtn.click();
    }
  }

  function ensurePromptModal() {
    if (promptModalEl) return promptModalEl;
    const backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop";
    backdrop.id = "watchLoginPromptModal";
    backdrop.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="watchPromptTitle">
        <h3 id="watchPromptTitle">Simpan Riwayat Menit &amp; Progres Video?</h3>
        <p id="watchPromptDesc">Bos sudah memantau beberapa video materi. Masuk dengan akun Google supaya riwayat menit tontonan, posisi terakhir, dan progres belajar tersimpan lebih rapi.</p>
        <div id="watchPromptStats" class="rekap-list" style="margin-bottom:12px;"></div>
        <div class="modal-actions">
          <button type="button" class="btn-logout" id="watchPromptLaterBtn">Nanti Saja</button>
          <button type="button" class="btn-google" id="watchPromptLoginBtn">Masuk dengan Google</button>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.classList.remove("open");
    });
    backdrop.querySelector("#watchPromptLaterBtn").addEventListener("click", () => {
      backdrop.classList.remove("open");
    });
    backdrop.querySelector("#watchPromptLoginBtn").addEventListener("click", () => {
      backdrop.classList.remove("open");
      triggerGoogleLoginFromApp();
    });

    promptModalEl = backdrop;
    return backdrop;
  }

  function maybePromptGuestLogin(latestEntry) {
    if (!isGuestUser()) return;
    if (sessionStorage.getItem(PROMPT_SEEN_KEY) === "1") return;

    guestClosedOrCompletedCount += 1;
    if (guestClosedOrCompletedCount < PROMPT_AFTER_VIDEOS) return;

    sessionStorage.setItem(PROMPT_SEEN_KEY, "1");
    const modal = ensurePromptModal();
    const statsBox = modal.querySelector("#watchPromptStats");
    const allEntries = Object.values(historyMap);
    const totalWatchedSec = allEntries.reduce((acc, item) => acc + (item.watchedSec || 0), 0);
    const totalSkips = allEntries.reduce((acc, item) => acc + (item.skipCount || 0), 0);

    statsBox.innerHTML = `
      <div class="rekap-item"><strong>Video terakhir:</strong> ${escapeHtml(latestEntry.title)} (${formatDuration(latestEntry.watchedSec)} terputar, ${latestEntry.skipCount}x skip)</div>
      <div class="rekap-item"><strong>Total waktu terputar sesi ini:</strong> ${formatDuration(totalWatchedSec)}</div>
      <div class="rekap-item"><strong>Total skip terdeteksi:</strong> ${totalSkips} kali</div>
    `;
    modal.classList.add("open");
  }

  function findModuleMetaByYtId(ytId) {
    const sourceList = Array.isArray(window.KULIAH_DATA_PEMBELAJARAN)
      ? window.KULIAH_DATA_PEMBELAJARAN
      : (typeof TOPIK_PEMBELAJARAN !== "undefined" && Array.isArray(TOPIK_PEMBELAJARAN) ? TOPIK_PEMBELAJARAN : []);
    if (sourceList.length) {
      const found = sourceList.find((m) => m.ytId === ytId);
      if (found) {
        return { moduleId: found.id, ytId: found.ytId, title: found.title, course: found.course };
      }
    }
    const pvbTitle = document.getElementById("pvbTitle");
    const titleText = pvbTitle ? pvbTitle.textContent.trim() : ytId;
    return { moduleId: `yt-${ytId}`, ytId, title: titleText, course: "" };
  }

  function upgradeIframeToTrackedPlayer(iframe) {
    if (!iframe || iframe.dataset.watchTracked === "1" || isApplyingPlayer) return;
    const src = iframe.getAttribute("src") || "";
    const match = src.match(/\/embed\/([a-zA-Z0-9_-]{11})/);
    const ytId = iframe.dataset.ytId || (match ? match[1] : "");
    if (!ytId) return;

    const container = iframe.parentElement;
    if (!container) return;

    const meta = findModuleMetaByYtId(ytId);
    if (sessionState.moduleId && sessionState.moduleId !== meta.moduleId) {
      flushSession("switch", false);
    }

    isApplyingPlayer = true;
    destroyCurrentPlayer();

    const existing = getEntry(meta.moduleId, meta);
    const startSec =
      existing.lastPositionSec > 5 && existing.lastPositionSec < (existing.durationSec || 99999) - 10
        ? existing.lastPositionSec
        : 0;

    sessionState = {
      moduleId: meta.moduleId,
      ytId: meta.ytId,
      title: meta.title,
      course: meta.course,
      hostContainer: container,
      lastTickTime: null,
      prevPlayerSec: startSec,
      hadSkipInSession: false,
      countedClosure: false
    };

    const hostDiv = document.createElement("div");
    hostDiv.id = `yt-player-${meta.moduleId}-${Date.now()}`;
    hostDiv.dataset.watchTracked = "1";
    hostDiv.dataset.ytId = ytId;
    container.innerHTML = "";
    container.appendChild(hostDiv);

    loadYouTubeApi(() => {
      try {
        ytPlayer = new window.YT.Player(hostDiv.id, {
          videoId: ytId,
          playerVars: {
            enablejsapi: 1,
            origin: window.location.origin,
            rel: 0,
            ...(startSec > 0 ? { start: startSec } : {})
          },
          events: {
            onReady: (ev) => {
              try {
                const dur = ev.target.getDuration();
                if (Number.isFinite(dur) && dur > 0) {
                  const fresh = getEntry(meta.moduleId, meta);
                  fresh.durationSec = Math.floor(dur);
                  recomputeCoverage(fresh);
                  scheduleSaveHistory();
                }
              } catch (_) {}
              startPolling();
            },
            onStateChange: (ev) => {
              const PS = (window.YT && window.YT.PlayerState) || {};
              const fresh = getEntry(meta.moduleId, meta);

              if (ev.data === PS.PLAYING) {
                let cur = sessionState.prevPlayerSec;
                try {
                  cur = Number(ev.target.getCurrentTime() || 0);
                } catch (_) {}
                if (Number.isFinite(cur) && cur >= 0) {
                  recordJumpIfNeeded(fresh, cur, 0);
                  sessionState.prevPlayerSec = cur;
                  fresh.lastPositionSec = Math.floor(cur);
                  scheduleSaveHistory();
                }
                sessionState.lastTickTime = Date.now();
                startPolling();
              } else if (ev.data === PS.PAUSED) {
                try {
                  const cur = Number(ev.target.getCurrentTime() || 0);
                  if (Number.isFinite(cur) && cur >= 0) {
                    sessionState.prevPlayerSec = cur;
                  }
                } catch (_) {}
                flushSession("pause", false);
                sessionState.lastTickTime = null;
              } else if (ev.data === PS.ENDED) {
                flushSession("ended", true);
                sessionState.lastTickTime = null;
              }
            }
          }
        });
      } catch (err) {
        console.warn("YT.Player attach warning:", err);
      } finally {
        isApplyingPlayer = false;
      }
    });
  }

  function notifyVideoClosed(moduleId) {
    if (moduleId && sessionState.moduleId && sessionState.moduleId !== moduleId) return;
    flushSession("close", false);
    destroyCurrentPlayer();
    sessionState.moduleId = null;
    sessionState.hostContainer = null;
    sessionState.lastTickTime = null;
  }

  function renderBadgesOnCards() {
    if (isSyncingBadges) return;
    isSyncingBadges = true;
    try {
      const cards = document.querySelectorAll(".topic-card[id^='card-']");
      cards.forEach((card) => {
        const moduleId = card.id.replace(/^card-/, "");
        const entry = historyMap[moduleId];
        let badge = card.querySelector(".watch-telemetry-badge");

        if (!entry || (entry.watchedSec <= 0 && entry.skipCount <= 0)) {
          if (badge) badge.remove();
          return;
        }

        const skipText = entry.skipCount > 0 ? ` • ${entry.skipCount}x skip` : "";
        const posText = entry.lastPositionSec > 0 ? ` • posisi ${formatDuration(entry.lastPositionSec)}` : "";
        const nextText = `Terputar ${formatDuration(entry.watchedSec)} (${entry.coveragePct}%)${posText}${skipText}`;

        if (!badge) {
          badge = document.createElement("div");
          badge.className = "watch-telemetry-badge";
          badge.textContent = nextText;
          const titleEl = card.querySelector(".topic-title");
          if (titleEl && titleEl.parentNode) {
            titleEl.insertAdjacentElement("afterend", badge);
          }
        } else if (badge.textContent !== nextText) {
          badge.textContent = nextText;
        }
      });
    } finally {
      isSyncingBadges = false;
    }
  }

  function renderHistorySummaryPanel() {
    const container = document.getElementById("watchHistoryPanel");
    if (!container) return;

    const studiedSet = getStudiedSet();
    const list = Object.values(historyMap).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    if (!list.length) {
      container.innerHTML = `<div style="color:var(--text-muted); font-style:italic;">Belum ada riwayat &amp; bukti tontonan video terekam.</div>`;
      return;
    }

    container.innerHTML = list.map((item) => {
      const isMarkedDone = studiedSet.has(item.moduleId);
      const statusLabel = isMarkedDone
        ? "Selesai (Ditandai Paham)"
        : (item.completed ? "Tercapai (>=80%)" : "Sedang Dipantau");
      const skipsDetail = item.skipLogs && item.skipLogs.length
        ? item.skipLogs.slice(-3).map((s) => `${formatDuration(s.fromSec)}→${formatDuration(s.toSec)} (${escapeHtml(s.direction)})`).join(", ")
        : "-";
      return `
        <div class="rekap-item">
          <div><strong>${escapeHtml(item.title)}</strong> <span style="opacity:.75;">(${escapeHtml(item.course || "Umum")})</span></div>
          <div>Bukti: <strong>${formatDuration(item.watchedSec)}</strong> / ${item.durationSec ? formatDuration(item.durationSec) : "?"} (${item.coveragePct}%) • Posisi: ${formatDuration(item.lastPositionSec)} • Skip: <strong>${item.skipCount}x</strong> • <strong>${escapeHtml(statusLabel)}</strong></div>
          <div style="font-size:11px;opacity:.8;">Riwayat skip terakhir: ${skipsDetail}</div>
        </div>
      `;
    }).join("");
  }

  function buildProofText() {
    const studiedSet = getStudiedSet();
    const list = Object.values(historyMap).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    if (!list.length) return "";

    const totalWatchedSec = list.reduce((acc, item) => acc + (Number(item.watchedSec) || 0), 0);
    const totalSkips = list.reduce((acc, item) => acc + (Number(item.skipCount) || 0), 0);
    const doneCount = list.filter((item) => studiedSet.has(item.moduleId) || item.completed).length;

    const lines = [
      `BUKTI REKAP TONTONAN VIDEO — PORTAL KURASI KEL. 4`,
      `Total Video Terpantau: ${list.length} | Selesai: ${doneCount} | Durasi Terputar: ${formatDuration(totalWatchedSec)} | Total Skip: ${totalSkips}x`,
      `----------------------------------------`
    ];

    list.forEach((item, idx) => {
      const isMarkedDone = studiedSet.has(item.moduleId);
      const statusText = isMarkedDone ? "Selesai" : (item.completed ? ">=80%" : "Proses");
      lines.push(
        `${idx + 1}. [${item.course || "Umum"}] ${item.title} — Terputar ${formatDuration(item.watchedSec)}/${item.durationSec ? formatDuration(item.durationSec) : "?"} (${item.coveragePct}%), Posisi ${formatDuration(item.lastPositionSec)}, Skip ${item.skipCount}x, Status: ${statusText}`
      );
    });

    return lines.join("\n");
  }

  async function copyProofSummary() {
    const text = buildProofText();
    if (!text) return false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {}

    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (_) {
      return false;
    }
  }

  document.addEventListener("click", (e) => {
    const closeBtn = e.target.closest("#pvbCloseBtn");
    if (closeBtn) {
      notifyVideoClosed(sessionState.moduleId);
    }
  });

  window.addEventListener("beforeunload", () => {
    if (sessionState.moduleId) {
      flushSession("unload", false);
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    const sec = document.getElementById("watchHistorySection");
    const toggleBtn = document.getElementById("watchHistoryToggleBtn");
    const toggleLbl = document.getElementById("watchHistoryToggleLabel");
    if (sec && toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const collapsed = sec.classList.toggle("collapsed");
        toggleBtn.setAttribute("aria-expanded", String(!collapsed));
        if (toggleLbl) toggleLbl.textContent = collapsed ? "Buka" : "Tutup";
      });
    }

    const clearBtn = document.getElementById("clearWatchHistoryBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        const confirmed = window.confirm(
          "Yakin menghapus riwayat tontonan? Tindakan ini akan menghapus seluruh riwayat tontonan saat ini!"
        );
        if (!confirmed) return;
        window.WatchTracker.clearHistory();
      });
    }

    const cardsRoot = document.getElementById("cardsContainer") || document.body;
    const rootObserver = new MutationObserver(() => {
      if (isApplyingPlayer || isSyncingBadges) return;
      renderBadgesOnCards();

      const iframe = document.querySelector("#pvbVideoSlot iframe, [id^='card-video-slot-'] iframe");
      if (iframe && iframe.dataset.watchTracked !== "1") {
        upgradeIframeToTrackedPlayer(iframe);
        return;
      }

      if (sessionState.moduleId && sessionState.hostContainer) {
        const stillInDom = document.body.contains(sessionState.hostContainer) &&
          sessionState.hostContainer.querySelector("iframe");
        if (!stillInDom) {
          notifyVideoClosed(sessionState.moduleId);
        }
      }
    });
    rootObserver.observe(cardsRoot, { childList: true, subtree: true });

    const pvbSlot = document.getElementById("pvbVideoSlot");
    if (pvbSlot && pvbSlot !== cardsRoot) {
      const pvbObserver = new MutationObserver(() => {
        if (isApplyingPlayer || isSyncingBadges) return;
        const iframe = pvbSlot.querySelector("iframe");
        if (iframe && iframe.dataset.watchTracked !== "1") {
          upgradeIframeToTrackedPlayer(iframe);
        }
      });
      pvbObserver.observe(pvbSlot, { childList: true, subtree: true });
    }

    renderBadgesOnCards();
    renderHistorySummaryPanel();
  });

  window.WatchTracker = {
    notifyVideoClosed,
    getHistory: () => ({ ...historyMap }),
    clearHistory: () => {
      historyMap = {};
      saveHistory();
      renderBadgesOnCards();
      renderHistorySummaryPanel();
    },
    renderHistorySummaryPanel,
    buildProofText,
    copyProofSummary
  };
})();
