/* ============================================================
   Missionslogbuch — App-Logik (localStorage-basiert)
   ============================================================ */

const STORAGE_KEY = "pcplan_state_v1";

/* ---------- State ---------- */

function defaultState() {
  const days = {};
  DAYS.forEach(d => {
    days[d.day] = {
      warmup: false, lernimpuls: false, tastatur: false, abschluss: false,
      missionChecked: d.missionSteps.map(() => false),
      status: "locked",        // locked | open | review | done
      keyboardTimeSec: null,   // für Tag 7 / 14 / 34 Zeitmessung
      keyboardErrors: null,
      completedAt: null,
    };
  });
  days[1].status = "open";
  const badges = {};
  BADGES.forEach(b => { badges[b.id] = { earned: false, earnedAt: null }; });
  return {
    mode: "trainee",
    currentDay: 1,
    days,
    badges,
    baseline: null, // { timeSec, errors } aus Tag 7
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    // Merge safety: falls neue Tage/Badges hinzukamen
    const base = defaultState();
    return { ...base, ...parsed, days: { ...base.days, ...parsed.days }, badges: { ...base.badges, ...parsed.badges } };
  } catch (e) {
    console.error("State konnte nicht geladen werden, setze zurück.", e);
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

let state = loadState();

/* ---------- Mobile Off-Canvas-Navigation ---------- */

const sidebarEl = document.querySelector(".sidebar");
const navToggleEl = document.getElementById("navToggle");
const navBackdropEl = document.getElementById("navBackdrop");

function openNav() {
  sidebarEl.classList.add("open");
  navBackdropEl.classList.add("show");
  navToggleEl.classList.add("open");
  navToggleEl.setAttribute("aria-expanded", "true");
  navToggleEl.textContent = "✕";
}
function closeNav() {
  sidebarEl.classList.remove("open");
  navBackdropEl.classList.remove("show");
  navToggleEl.classList.remove("open");
  navToggleEl.setAttribute("aria-expanded", "false");
  navToggleEl.textContent = "☰";
}
navToggleEl.addEventListener("click", () => {
  sidebarEl.classList.contains("open") ? closeNav() : openNav();
});
navBackdropEl.addEventListener("click", closeNav);

/* ---------- Helpers ---------- */

function dayState(n) { return state.days[n]; }

function isDayFullyChecked(n) {
  const ds = dayState(n);
  const d = getDay(n);
  return ds.warmup && ds.lernimpuls && ds.tastatur && ds.abschluss &&
    ds.missionChecked.every(Boolean) && ds.missionChecked.length === d.missionSteps.length;
}

function phaseCompletionCount(n) {
  const ds = dayState(n);
  return [ds.warmup, ds.lernimpuls, ds.tastatur, ds.abschluss].filter(Boolean).length;
}

function unlockNextDay(n) {
  const next = n + 1;
  if (state.days[next] && state.days[next].status === "locked") {
    state.days[next].status = "open";
  }
}

function overallProgressPct() {
  const doneCount = Object.values(state.days).filter(d => d.status === "done").length;
  return Math.round((doneCount / DAYS.length) * 100);
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => t.classList.remove("show"), 2600);
}

function fmtTime(sec) {
  if (sec == null) return "–";
  const m = Math.floor(sec / 60), s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

/* ============================================================
   SIDEBAR
   ============================================================ */

function renderSidebar() {
  const nav = document.getElementById("weekNav");
  nav.innerHTML = "";
  WEEKS.forEach(w => {
    const daysInWeek = DAYS.filter(d => d.week === w.id);
    const btn = document.createElement("button");
    btn.className = "week-nav-item" + (getDay(state.currentDay).week === w.id ? " current" : "");
    btn.innerHTML = `
      <span class="week-nav-icon">${w.icon}</span>
      <span class="week-nav-text">
        <strong>Woche ${w.id}</strong>
        <span>${w.title}</span>
      </span>
      <span class="week-nav-days">
        ${daysInWeek.map(d => {
          const st = dayState(d.day).status;
          const cur = d.day === state.currentDay ? " current-day" : "";
          const cls = st === "done" ? "done" : st === "review" ? "review" : "";
          return `<span class="week-day-dot ${cls}${cur}" title="Tag ${d.day}"></span>`;
        }).join("")}
      </span>`;
    btn.addEventListener("click", () => {
      const firstOpenDay = daysInWeek.find(d => dayState(d.day).status !== "locked") || daysInWeek[0];
      goToDay(firstOpenDay.day);
      if (state.mode === "tutor") switchTutorTab("prep", firstOpenDay.day);
      closeNav();
    });
    nav.appendChild(btn);
  });

  document.getElementById("overallPct").textContent = overallProgressPct() + "%";
  document.getElementById("overallFill").style.width = overallProgressPct() + "%";
}

/* ============================================================
   MODE SWITCHING
   ============================================================ */

function setMode(mode) {
  state.mode = mode;
  saveState();
  document.body.dataset.mode = mode;
  document.querySelectorAll(".mode-btn").forEach(b => {
    const active = b.dataset.modeBtn === mode;
    b.classList.toggle("active", active);
    b.setAttribute("aria-selected", active);
  });
  document.getElementById("traineeView").hidden = mode !== "trainee";
  document.getElementById("tutorView").hidden = mode !== "tutor";
  if (mode === "trainee") renderTrainee();
  else renderTutor();
  renderSidebar();
}

document.querySelectorAll(".mode-btn").forEach(b => {
  b.addEventListener("click", () => { setMode(b.dataset.modeBtn); closeNav(); });
});

/* ============================================================
   TRAINEE VIEW
   ============================================================ */

function goToDay(n) {
  if (n < 1 || n > DAYS.length) return;
  if (dayState(n).status === "locked") { showToast("Dieser Tag ist noch gesperrt."); return; }
  state.currentDay = n;
  saveState();
  renderTrainee();
  renderSidebar();
}

function renderBadgeStrip() {
  const strip = document.getElementById("badgeStrip");
  strip.innerHTML = "";
  BADGES.forEach(b => {
    const bs = state.badges[b.id];
    const el = document.createElement("div");
    el.className = "patch" + (bs.earned ? " earned" : "");
    el.style.setProperty("--patch-color", patchColor(b.id));
    el.title = `${b.name} — ${bs.earned ? "erhalten" : b.condition}`;
    el.innerHTML = `${b.emoji}<span class="patch-label">${b.name}</span>`;
    strip.appendChild(el);
  });
}

function patchColor(badgeId) {
  const map = {
    "windows-rookie": "#7C8CF8", "file-detective": "#F2A93B", "web-scout": "#3FC79A",
    "office-creator": "#E8615B", "security-scout": "#4FD1C5", "troubleshooter": "#F2A93B",
    "keyboard-master": "#7C8CF8", "digital-pro": "#F2C94C",
  };
  return map[badgeId] || "#8B93AB";
}

function renderTrainee() {
  const n = state.currentDay;
  const d = getDay(n);
  const w = getWeek(d.week);
  const ds = dayState(n);

  document.getElementById("traineeWeekEyebrow").textContent = `Woche ${w.id} · ${w.levelName}`;
  document.getElementById("traineeDayTitle").textContent = `Tag ${n} — ${d.title}`;
  document.getElementById("dayIndicator").textContent = `Tag ${n} / 35`;
  document.getElementById("prevDayBtn").disabled = n <= 1;
  document.getElementById("nextDayBtn").disabled = n >= 35 || dayState(n + 1)?.status === "locked";

  document.getElementById("text-warmup").textContent = d.warmup;
  document.getElementById("text-lernimpuls").textContent = d.lernimpuls;
  document.getElementById("text-abschluss").textContent = d.abschluss;
  document.getElementById("tastaturTitle").textContent = "⌨️ " + d.tastatur.title;
  document.getElementById("tastaturTime").textContent = d.tastatur.duration;
  document.getElementById("text-tastatur").textContent = d.tastatur.content;

  document.getElementById("check-warmup").checked = ds.warmup;
  document.getElementById("check-lernimpuls").checked = ds.lernimpuls;
  document.getElementById("check-tastatur").checked = ds.tastatur;
  document.getElementById("check-abschluss").checked = ds.abschluss;

  const list = document.getElementById("missionList");
  list.innerHTML = "";
  d.missionSteps.forEach((step, i) => {
    const li = document.createElement("li");
    li.className = ds.missionChecked[i] ? "done" : "";
    li.innerHTML = `
      <span class="step-num">${String(i + 1).padStart(2, "0")}</span>
      <label class="check"><input type="checkbox" data-mission-idx="${i}" ${ds.missionChecked[i] ? "checked" : ""}><span></span></label>
      <span class="step-text">${step}</span>`;
    list.appendChild(li);
  });
  document.getElementById("missionCount").textContent = `${ds.missionChecked.filter(Boolean).length}/${d.missionSteps.length}`;

  renderBadgeStrip();
  updateSessionFooter();

  // Sonderfall: Keyboard-Baseline-Anzeige an Tag 14 / 34
  injectKeyboardWidget(d, ds);
}

function updateSessionFooter() {
  const n = state.currentDay;
  const ds = dayState(n);
  const missionDone = ds.missionChecked.every(Boolean) && ds.missionChecked.length > 0;
  const count = phaseCompletionCount(n) + (missionDone ? 1 : 0);
  document.getElementById("sessionStatus").textContent = `${count} von 5 Phasen abgeschlossen`;
  const finishBtn = document.getElementById("finishDayBtn");
  const allDone = isDayFullyChecked(n);
  finishBtn.disabled = !allDone || ds.status === "review" || ds.status === "done";
  finishBtn.textContent = ds.status === "done" ? "✓ Bereits abgeschlossen & bewertet"
    : ds.status === "review" ? "⏳ Wartet auf Bewertung durch Tutor"
    : "Tag abschließen → zur Bewertung";
}

["warmup", "lernimpuls", "tastatur", "abschluss"].forEach(phase => {
  document.getElementById(`check-${phase}`).addEventListener("change", (e) => {
    dayState(state.currentDay)[phase] = e.target.checked;
    saveState();
    updateSessionFooter();
    renderSidebar();
  });
});

document.getElementById("missionList").addEventListener("change", (e) => {
  if (e.target.dataset.missionIdx === undefined) return;
  const idx = Number(e.target.dataset.missionIdx);
  const ds = dayState(state.currentDay);
  ds.missionChecked[idx] = e.target.checked;
  saveState();
  renderTrainee();
});

document.getElementById("prevDayBtn").addEventListener("click", () => goToDay(state.currentDay - 1));
document.getElementById("nextDayBtn").addEventListener("click", () => goToDay(state.currentDay + 1));

document.getElementById("finishDayBtn").addEventListener("click", () => {
  const n = state.currentDay;
  const ds = dayState(n);
  const d = getDay(n);
  ds.status = "review";
  ds.completedAt = Date.now();
  saveState();
  showToast(d.badgeId ? "Tag abgeschlossen! Ein Badge wartet auf Bewertung. 🎉" : "Tag abgeschlossen! Bereit zur Bewertung durch deinen Tutor.");
  updateSessionFooter();
  renderSidebar();
});

/* Kleines Zeitmessungs-Widget für die Tastatur-Baselines (Tag 7, 14, 34) */
function injectKeyboardWidget(d, ds) {
  const card = document.querySelector('[data-phase="tastatur"] .phase-body');
  let widget = document.getElementById("kbWidget");
  if (widget) widget.remove();

  if (![7, 14, 34].includes(d.day)) return;

  widget = document.createElement("div");
  widget.id = "kbWidget";
  widget.style.marginTop = "12px";
  widget.style.display = "flex";
  widget.style.gap = "8px";
  widget.style.alignItems = "center";
  widget.style.flexWrap = "wrap";

  const savedTime = ds.keyboardTimeSec != null ? fmtTime(ds.keyboardTimeSec) : null;
  const baselineInfo = state.baseline
    ? `<span style="font-family:var(--font-mono);font-size:11.5px;color:var(--text-faint)">Startwert (Tag 7): ${fmtTime(state.baseline.timeSec)}</span>`
    : "";

  widget.innerHTML = `
    <input id="kbTimeInput" type="text" inputmode="numeric" placeholder="mm:ss" value="${savedTime ? savedTime : ""}"
      style="width:70px;background:var(--bg-panel-alt);border:1px solid var(--border);color:var(--text);border-radius:8px;padding:6px 8px;font-family:var(--font-mono);font-size:12.5px;">
    <button id="kbSaveBtn" style="background:var(--bg-panel-alt);border:1px solid var(--border);color:var(--text-muted);border-radius:999px;padding:6px 12px;font-size:11.5px;">Zeit speichern</button>
    ${baselineInfo}
  `;
  card.appendChild(widget);

  document.getElementById("kbSaveBtn").addEventListener("click", () => {
    const val = document.getElementById("kbTimeInput").value.trim();
    const match = val.match(/^(\d+):(\d{2})$/);
    if (!match) { showToast("Bitte im Format mm:ss eingeben (z. B. 1:45)."); return; }
    const sec = Number(match[1]) * 60 + Number(match[2]);
    ds.keyboardTimeSec = sec;
    if (d.day === 7) state.baseline = { timeSec: sec };
    saveState();
    showToast("Zeit gespeichert.");
    renderTrainee();
  });
}

/* ============================================================
   TUTOR VIEW
   ============================================================ */

let tutorTab = "board";
let prepSelectedDay = 1;

document.querySelectorAll(".tutor-tab").forEach(btn => {
  btn.addEventListener("click", () => switchTutorTab(btn.dataset.tutorTab));
});

function switchTutorTab(tab, dayForPrep) {
  tutorTab = tab;
  document.querySelectorAll(".tutor-tab").forEach(b => b.classList.toggle("active", b.dataset.tutorTab === tab));
  ["board", "prep", "badges"].forEach(t => {
    document.getElementById(`panel-${t}`).hidden = t !== tab;
  });
  if (tab === "prep") renderPrep(dayForPrep || prepSelectedDay);
  if (tab === "badges") renderBadgesPanel();
  if (tab === "board") renderBoard();
}

function renderTutor() {
  switchTutorTab(tutorTab);
}

/* --- Board --- */

function renderBoard() {
  const doneCount = Object.values(state.days).filter(d => d.status === "done").length;
  const reviewCount = Object.values(state.days).filter(d => d.status === "review").length;
  const badgeCount = Object.values(state.badges).filter(b => b.earned).length;
  const currentLevel = getWeek(getDay(state.currentDay).week).level;

  document.getElementById("statDone").textContent = doneCount;
  document.getElementById("statReview").textContent = reviewCount;
  document.getElementById("statBadges").textContent = `${badgeCount}/${BADGES.length}`;
  document.getElementById("statLevel").textContent = currentLevel;

  const board = document.getElementById("missionBoard");
  board.innerHTML = "";
  DAYS.forEach(d => {
    const st = dayState(d.day).status;
    const dotClass = st === "done" ? "dot--done" : st === "review" ? "dot--review" : st === "open" ? "dot--open" : "dot--locked";
    const tile = document.createElement("button");
    tile.className = "board-tile";
    tile.title = `Tag ${d.day}: ${d.title}`;
    tile.innerHTML = `<span>${d.day}</span><span class="dot ${dotClass}"></span>`;
    tile.addEventListener("click", () => switchTutorTab("prep", d.day));
    board.appendChild(tile);
  });
}

/* --- Prep --- */

function renderPrep(selectedDay) {
  prepSelectedDay = selectedDay || prepSelectedDay;
  const list = document.getElementById("prepList");
  list.innerHTML = "";
  DAYS.forEach(d => {
    const item = document.createElement("button");
    item.className = "prep-list-item" + (d.day === prepSelectedDay ? " active" : "");
    item.innerHTML = `<span class="num">${String(d.day).padStart(2, "0")}</span><span>${d.title}</span>`;
    item.addEventListener("click", () => renderPrep(d.day));
    list.appendChild(item);
  });

  const d = getDay(prepSelectedDay);
  const w = getWeek(d.week);
  const detail = document.getElementById("prepDetail");
  detail.innerHTML = `
    <span class="eyebrow">Woche ${w.id} · ${w.title}</span>
    <h2>Tag ${d.day} — ${d.title}</h2>
    <div class="prep-section">
      <h3>Warm-up (3–5 Min.)</h3><p>${d.warmup}</p>
    </div>
    <div class="prep-section">
      <h3>Lernimpuls (5 Min.)</h3><p>${d.lernimpuls}</p>
    </div>
    <div class="prep-section">
      <h3>Mission (15 Min.)</h3>
      <ul>${d.missionSteps.map(s => `<li>${s}</li>`).join("")}</ul>
    </div>
    <div class="prep-section">
      <h3>Tastaturanteil — ${d.tastatur.title} (${d.tastatur.duration})</h3><p>${d.tastatur.content}</p>
    </div>
    <div class="prep-section">
      <h3>Abschluss (5 Min.)</h3><p>${d.abschluss}</p>
    </div>
    ${d.badgeId ? `<div class="prep-section"><h3>Badge bei Abschluss</h3><p>${getBadge(d.badgeId).emoji} <strong>${getBadge(d.badgeId).name}</strong> — ${getBadge(d.badgeId).condition}</p></div>` : ""}
    ${d.prep && d.prep !== "—" ? `<div class="prep-note">📋 Vorbereitung: ${d.prep}</div>` : ""}
  `;
}

/* --- Badges --- */

function renderBadgesPanel() {
  const queue = document.getElementById("reviewQueue");
  const reviewDays = DAYS.filter(d => dayState(d.day).status === "review");
  queue.innerHTML = "";
  if (reviewDays.length === 0) {
    queue.innerHTML = `<div class="empty-state">Aktuell wartet kein Tag auf Bewertung. Sobald der Trainee einen Tag abschließt, erscheint er hier.</div>`;
  } else {
    reviewDays.forEach(d => {
      const item = document.createElement("div");
      item.className = "review-item";
      item.innerHTML = `
        <div class="review-info">
          <strong>Tag ${d.day} — ${d.title}</strong>
          <span>${d.badgeId ? `Badge fällig: ${getBadge(d.badgeId).emoji} ${getBadge(d.badgeId).name}` : "Kein Badge an diesem Tag — nur Abschluss bestätigen"}</span>
        </div>
        <div class="review-actions">
          <button class="btn-return" data-return="${d.day}">Zurück an Trainee</button>
          <button class="btn-award" data-award="${d.day}">${d.badgeId ? "Prüfen & Badge vergeben" : "Als erledigt bestätigen"}</button>
        </div>`;
      queue.appendChild(item);
    });
  }

  queue.querySelectorAll("[data-award]").forEach(btn => {
    btn.addEventListener("click", () => {
      const day = Number(btn.dataset.award);
      completeDay(day, true);
    });
  });
  queue.querySelectorAll("[data-return]").forEach(btn => {
    btn.addEventListener("click", () => {
      const day = Number(btn.dataset.return);
      returnDay(day);
    });
  });

  const vault = document.getElementById("badgeVault");
  vault.innerHTML = "";
  BADGES.forEach(b => {
    const bs = state.badges[b.id];
    const card = document.createElement("div");
    card.className = "vault-card" + (bs.earned ? " earned" : "");
    card.innerHTML = `
      <div class="patch patch--lg${bs.earned ? " earned" : ""}" style="--patch-color:${patchColor(b.id)}">${b.emoji}</div>
      <strong>${b.name}</strong>
      <span class="vault-condition">${b.condition}</span>
      <button class="vault-toggle" data-toggle-badge="${b.id}">${bs.earned ? "✓ Erhalten — zurücknehmen" : "Manuell vergeben"}</button>
    `;
    vault.appendChild(card);
  });
  vault.querySelectorAll("[data-toggle-badge]").forEach(btn => {
    btn.addEventListener("click", () => toggleBadgeManually(btn.dataset.toggleBadge));
  });
}

function completeDay(day, viaTutor) {
  const ds = dayState(day);
  const d = getDay(day);
  ds.status = "done";
  ds.completedAt = Date.now();
  if (d.badgeId) {
    state.badges[d.badgeId].earned = true;
    state.badges[d.badgeId].earnedAt = Date.now();
  }
  unlockNextDay(day);
  saveState();
  showToast(d.badgeId ? `Badge „${getBadge(d.badgeId).name}“ vergeben! 🏅` : `Tag ${day} bestätigt.`);
  renderBadgesPanel();
  renderBoard();
  renderSidebar();
}

function returnDay(day) {
  const ds = dayState(day);
  ds.status = "open";
  saveState();
  showToast(`Tag ${day} wurde an den Trainee zurückgegeben.`);
  renderBadgesPanel();
  renderBoard();
  renderSidebar();
}

function toggleBadgeManually(badgeId) {
  const bs = state.badges[badgeId];
  bs.earned = !bs.earned;
  bs.earnedAt = bs.earned ? Date.now() : null;
  saveState();
  renderBadgesPanel();
  renderBoard();
}

/* ============================================================
   RESET
   ============================================================ */

document.getElementById("resetBtn").addEventListener("click", () => {
  if (!confirm("Wirklich den gesamten Fortschritt (alle Tage & Badges) zurücksetzen? Das kann nicht rückgängig gemacht werden.")) return;
  state = defaultState();
  saveState();
  setMode("trainee");
  goToDay(1);
  showToast("Fortschritt wurde zurückgesetzt.");
});

/* ============================================================
   INIT
   ============================================================ */

function init() {
  setMode(state.mode || "trainee");
  goToDay(state.currentDay || 1);
  renderSidebar();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => { /* offline-first, silent fail ok */ });
  }
}

init();
