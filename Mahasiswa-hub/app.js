(function () {
  'use strict';

  /* ---------- Safe Storage ---------- */
  const STORAGE_KEY = 'pnf_hub_state_v3';
  let memoryFallback = null;
  const safeStorage = {
    get(key) {
      try {
        return window.localStorage.getItem(key);
      } catch (e) {
        return memoryFallback;
      }
    },
    set(key, val) {
      try {
        window.localStorage.setItem(key, val);
      } catch (e) {
        memoryFallback = val;
      }
    }
  };

  /* ---------- Inline SVG Icons ---------- */
  const ICONS = {
    logo: '<path d="M12 3L2 8l10 5 10-5-10-5z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M6 10.5v5.5c0 1.8 2.7 3.5 6 3.5s6-1.7 6-3.5v-5.5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>',
    home: '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1v-9.5z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M4 19a2 2 0 0 1 2-2h14" stroke="currentColor" stroke-width="2" fill="none"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="3" stroke="currentColor" stroke-width="2" fill="none"/><path d="M8 3v4M16 3v4M3 10h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    check: '<path d="M9 11l3 3L22 4" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>',
    note: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M14 2v6h6M8 13h8M8 17h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2.5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" stroke="currentColor" stroke-width="2"/>',
    settings: '<circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2" fill="none"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h0A1.65 1.65 0 0 0 10 3.09V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h0a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v0a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" stroke="currentColor" stroke-width="1.8" fill="none"/>',
    search: '<circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2" fill="none"/><path d="M20 20l-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    sun: '<circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    plus: '<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    x: '<path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    edit: '<path d="M12 20h9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    pin: '<path d="M12 17v5M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>',
    clock: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    flame: '<path d="M12 2s4 4.5 4 8.5a4 4 0 1 1-8 0C8 6.5 12 2 12 2z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M12 14.5c1.1 0 2 .9 2 2a2 2 0 1 1-4 0c0-1.1.9-2 2-2z" stroke="currentColor" stroke-width="1.6" fill="none"/>',
    compass: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2" fill="none"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" stroke="currentColor" stroke-width="1.8" fill="none"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="9" cy="7" r="4" stroke="currentColor" stroke-width="2" fill="none"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>',
    download: '<path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    upload: '<path d="M12 15V3m0 0l-4 4m4-4l4 4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.07 0l2.83-2.83a5 5 0 0 0-7.07-7.07L11 4.93M14 11a5 5 0 0 0-7.07 0L4.1 13.83a5 5 0 0 0 7.07 7.07L13 19.07" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>',
    spark: '<path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>',
    tick: '<path d="M5 12l5 5L20 7" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    print: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" stroke="currentColor" stroke-width="2" fill="none"/><rect x="6" y="14" width="12" height="8" rx="1" stroke="currentColor" stroke-width="2" fill="none"/>',
    play: '<polygon points="6 4 20 12 6 20 6 4" fill="currentColor"/>',
    pause: '<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor"/>',
    reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M3 3v5h5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    target: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="5" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/><polyline points="2 17 12 22 22 17" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><polyline points="2 12 12 17 22 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
  };

  function icon(name, size = 18) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.book}</svg>`;
  }

  /* ---------- Utilities ---------- */
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function uid(prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function offsetDate(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const da = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${da}`;
  }

  function formatDateID(dateStr) {
    if (!dateStr) return 'Tanpa tanggal';
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function daysUntil(dateStr) {
    if (!dateStr) return null;
    const parts = dateStr.split('-');
    if (parts.length !== 3) return null;
    const target = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((target - today) / 86400000);
  }

  function todayDayName() {
    const map = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    return map[new Date().getDay()];
  }

  function getInitials(name) {
    return (name || 'PN')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(w => w[0]?.toUpperCase() || '')
      .join('');
  }

  /* ---------- Empty / Clean Default State (Tanpa template MK & checklist bawaan) ---------- */
  function buildDefaultState() {
    return {
      hasInitialized: true,
      theme: 'light',
      profile: {
        name: '',
        nim: '',
        prodi: 'S1 Pendidikan Nonformal',
        faculty: 'Fakultas Ilmu Pendidikan',
        university: '',
        offering: '',
        semester: '',
        targetGpa: '',
        advisor: '',
        examTitle: 'Target UTS / UAS',
        examDate: ''
      },
      courses: [],
      tasks: [],
      notes: [],
      portfolio: [],
      workflowItems: [],
      studyMinutes: 0,
      studySessions: 0
    };
  }

  /* ---------- State Management ---------- */
  let state = loadState();
  let currentView = 'dashboard';
  let searchQuery = '';
  let taskViewMode = 'list'; // 'list' | 'kanban'
  let taskFilterCourse = 'all';
  let taskFilterStatus = 'all';
  let noteFilterTag = 'all';
  let noteFilterCourse = 'all';

  // Pomodoro timer runtime
  let pomoMode = 'focus';
  let pomoDuration = 25 * 60;
  let pomoLeft = 25 * 60;
  let pomoRunning = false;
  let pomoTimer = null;

  function loadState() {
    const def = buildDefaultState();
    try {
      const raw = safeStorage.get(STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return def;

      const hasInitialized = Boolean(parsed.hasInitialized);
      return {
        ...def,
        ...parsed,
        hasInitialized: true,
        theme: parsed.theme === 'dark' ? 'dark' : 'light',
        profile: { ...def.profile, ...(parsed.profile || {}) },
        courses: Array.isArray(parsed.courses) ? parsed.courses : (hasInitialized ? [] : def.courses),
        tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
        notes: Array.isArray(parsed.notes) ? parsed.notes : [],
        portfolio: Array.isArray(parsed.portfolio) ? parsed.portfolio : [],
        workflowItems: Array.isArray(parsed.workflowItems) ? parsed.workflowItems : [],
        studyMinutes: Number(parsed.studyMinutes) || 0,
        studySessions: Number(parsed.studySessions) || 0
      };
    } catch (e) {
      return def;
    }
  }

  function saveState() {
    state.hasInitialized = true;
    safeStorage.set(STORAGE_KEY, JSON.stringify(state));
    updateSidebarBadges();
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme === 'dark' ? 'dark' : 'light');
    const btn = document.getElementById('themeToggle');
    if (btn) btn.innerHTML = icon(state.theme === 'dark' ? 'sun' : 'moon', 18);
  }

  function toast(msg, tone = 'info') {
    const wrap = document.getElementById('toastWrap');
    const el = document.createElement('div');
    el.className = 'toast';
    const dotColor = tone === 'success' ? '#0CA678' : tone === 'danger' ? '#E03131' : '#5C7CFA';
    el.innerHTML = `<span style="width:8px;height:8px;border-radius:50%;background:${dotColor};flex-shrink:0;"></span><span>${esc(msg)}</span>`;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(16px)';
      el.style.transition = 'all 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 2800);
  }

  /* ---------- Derived Helpers ---------- */
  function getCourse(id) {
    if (id === 'umum') return { id: 'umum', name: 'Umum / Lintas MK', color: '#64748B', icon: 'spark' };
    return state.courses.find(c => c.id === id) || { id: '', name: 'Umum', color: '#64748B', icon: 'book' };
  }

  function calcAttendance(course) {
    const arr = Array.isArray(course.attendance) ? course.attendance : Array(16).fill(0);
    const recorded = arr.filter(v => v > 0).length;
    const present = arr.filter(v => v === 1).length;
    const izin = arr.filter(v => v === 2).length;
    const sakit = arr.filter(v => v === 3).length;
    const alpa = arr.filter(v => v === 4).length;
    const pct = recorded > 0 ? Math.round((present / recorded) * 100) : null;
    return { recorded, present, izin, sakit, alpa, pct };
  }

  function overallAttendance() {
    let totalRec = 0, totalPres = 0;
    state.courses.forEach(c => {
      const st = calcAttendance(c);
      totalRec += st.recorded;
      totalPres += st.present;
    });
    return totalRec ? Math.round((totalPres / totalRec) * 100) : null;
  }

  function priorityInfo(p) {
    if (p === 'high') return { label: 'Tinggi', cls: 'chip-danger' };
    if (p === 'low') return { label: 'Santai', cls: 'chip-success' };
    return { label: 'Sedang', cls: 'chip-warning' };
  }

  function statusInfo(s) {
    if (s === 'done') return { label: 'Selesai', cls: 'chip-success' };
    if (s === 'doing') return { label: 'Dikerjakan', cls: 'chip-primary' };
    if (s === 'review') return { label: 'Revisi / Review', cls: 'chip-violet' };
    return { label: 'Belum Mulai', cls: 'chip-neutral' };
  }

  /* ---------- Navigation Setup ---------- */
  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Beranda', sub: 'Ringkasan aktivitas kuliah S1 PNF', icon: 'home' },
    { id: 'courses', label: 'Mata Kuliah', sub: 'Kelola mata kuliah, jadwal & dosen', icon: 'book' },
    { id: 'schedule', label: 'Jadwal & Presensi', sub: 'Kalender mingguan & 16 pertemuan', icon: 'calendar' },
    { id: 'tasks', label: 'Tugas & Ujian', sub: 'Daftar, Kanban & progres deadline', icon: 'check' },
    { id: 'notes', label: 'Catatan', sub: 'Catatan kuliah & rangkuman belajar', icon: 'note' },
    { id: 'portfolio', label: 'Portofolio & Alur', sub: 'Karya portofolio & checklist mandiri', icon: 'briefcase' },
    { id: 'settings', label: 'Profil & Backup', sub: 'Identitas, reset, ekspor JSON & PDF', icon: 'settings' }
  ];

  function renderNav() {
    const sNav = document.getElementById('sidebarNav');
    sNav.innerHTML = NAV_ITEMS.map(item => `
      <button class="nav-item ${currentView === item.id ? 'active' : ''}" data-nav="${item.id}" type="button">
        ${icon(item.icon, 18)}
        <span>${item.label}</span>
        ${item.id === 'tasks' ? `<span class="nav-badge" id="navTaskBadge">0</span>` : ''}
        ${item.id === 'courses' ? `<span class="nav-badge">${state.courses.length}</span>` : ''}
      </button>
    `).join('');

    sNav.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => {
        navigate(btn.dataset.nav);
        closeDrawer();
      });
    });

    const mobileTabs = ['dashboard', 'courses', 'schedule', 'tasks', 'notes'];
    const bNav = document.getElementById('bottomNav');
    bNav.innerHTML = mobileTabs.map(id => {
      const item = NAV_ITEMS.find(n => n.id === id);
      const short = id === 'schedule' ? 'Jadwal' : id === 'courses' ? 'MK' : id === 'tasks' ? 'Tugas' : id === 'notes' ? 'Catatan' : 'Beranda';
      return `
        <button class="bnav-btn ${currentView === id ? 'active' : ''}" data-bnav="${id}" type="button">
          ${icon(item.icon, 20)}
          <span>${short}</span>
        </button>
      `;
    }).join('');
    bNav.querySelectorAll('[data-bnav]').forEach(btn => btn.addEventListener('click', () => navigate(btn.dataset.bnav)));

    updateSidebarBadges();
    updateProfileChrome();
  }

  function updateSidebarBadges() {
    const activeTasks = state.tasks.filter(t => t.status !== 'done').length;
    const badge = document.getElementById('navTaskBadge');
    if (badge) badge.textContent = activeTasks;
  }

  function updateProfileChrome() {
    const name = state.profile.name || 'Mahasiswa PNF';
    const metaParts = [
      state.profile.nim ? `NIM ${state.profile.nim}` : '',
      state.profile.offering || ''
    ].filter(Boolean);
    document.getElementById('sideAvatar').textContent = getInitials(name);
    document.getElementById('sideName').textContent = name;
    document.getElementById('sideNim').textContent = metaParts.length ? metaParts.join(' • ') : 'Atur profil di Pengaturan';
  }

  function navigate(view) {
    currentView = view;
    const meta = NAV_ITEMS.find(n => n.id === view) || NAV_ITEMS[0];
    document.getElementById('topbarTitle').textContent = meta.label;
    document.getElementById('topbarSub').textContent = meta.sub;
    renderNav();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------- Drawer ---------- */
  function openDrawer() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('drawerOverlay').classList.add('open');
  }
  function closeDrawer() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('drawerOverlay').classList.remove('open');
  }

  /* ---------- Modal System ---------- */
  function openModal({ title, bodyHtml, footHtml, maxWidth }) {
    const modal = document.querySelector('.modal');
    modal.style.maxWidth = maxWidth || '580px';
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = bodyHtml;
    document.getElementById('modalFoot').innerHTML = footHtml || '';
    document.getElementById('modalBackdrop').classList.add('open');
  }
  function closeModal() {
    document.getElementById('modalBackdrop').classList.remove('open');
  }

  function confirmDialog(title, message, onConfirm, confirmLabel = 'Ya, Lanjutkan') {
    openModal({
      title,
      maxWidth: '430px',
      bodyHtml: `<p style="margin:0;color:var(--text-secondary);line-height:1.55;font-size:0.9rem;">${esc(message)}</p>`,
      footHtml: `
        <button class="btn btn-secondary" type="button" id="cfCancel">Batal</button>
        <button class="btn btn-danger" type="button" id="cfOk">${esc(confirmLabel)}</button>
      `
    });
    document.getElementById('cfCancel').onclick = closeModal;
    document.getElementById('cfOk').onclick = () => {
      closeModal();
      onConfirm();
    };
  }

  /* ---------- View Renderer ---------- */
  function renderCurrentView() {
    const el = document.getElementById('viewContainer');
    if (currentView === 'dashboard') el.innerHTML = viewDashboard();
    else if (currentView === 'courses') el.innerHTML = viewCourses();
    else if (currentView === 'schedule') el.innerHTML = viewSchedule();
    else if (currentView === 'tasks') el.innerHTML = viewTasks();
    else if (currentView === 'notes') el.innerHTML = viewNotes();
    else if (currentView === 'portfolio') el.innerHTML = viewPortfolio();
    else if (currentView === 'settings') el.innerHTML = viewSettings();

    el.classList.remove('view-enter');
    void el.offsetWidth;
    el.classList.add('view-enter');
    bindViewEvents();
  }

  /* ---------- VIEW 1: DASHBOARD ---------- */
  function greetingByTime() {
    const h = new Date().getHours();
    if (h < 11) return 'Selamat pagi';
    if (h < 15) return 'Selamat siang';
    if (h < 19) return 'Selamat sore';
    return 'Selamat malam';
  }

  function viewDashboard() {
    const firstName = (state.profile.name || '').trim().split(/\s+/)[0] || 'Mahasiswa';
    const activeTasks = state.tasks.filter(t => t.status !== 'done');
    const doneTasks = state.tasks.filter(t => t.status === 'done').length;
    const totalTasks = state.tasks.length;
    const dueSoon = activeTasks.filter(t => {
      const d = daysUntil(t.dueDate);
      return d !== null && d >= 0 && d <= 7;
    });
    const totalSks = state.courses.reduce((a, c) => a + (Number(c.sks) || 0), 0);
    const attAvg = overallAttendance();
    const examDays = daysUntil(state.profile.examDate);
    const today = todayDayName();
    const todayClasses = state.courses
      .filter(c => c.day === today)
      .sort((a, b) => (a.startTime || '').localeCompare(b.startTime || ''));

    const upcoming = [...activeTasks]
      .sort((a, b) => (a.dueDate || '9999-99-99').localeCompare(b.dueDate || '9999-99-99'))
      .slice(0, 5);

    const q = searchQuery.trim().toLowerCase();
    const filteredUpcoming = q
      ? upcoming.filter(t => t.title.toLowerCase().includes(q) || getCourse(t.courseId).name.toLowerCase().includes(q))
      : upcoming;

    const pctDone = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;

    const r = 48;
    const circ = 2 * Math.PI * r;
    const ratio = pomoLeft / pomoDuration;
    const dashOffset = circ * (1 - ratio);
    const mm = String(Math.floor(pomoLeft / 60)).padStart(2, '0');
    const ss = String(pomoLeft % 60).padStart(2, '0');

    const pillItems = [
      state.profile.prodi,
      state.profile.offering,
      state.profile.semester
    ].filter(Boolean);

    return `
      <section class="hero">
        <div class="hero-copy">
          ${pillItems.length ? `<div class="hero-pill">${icon('spark', 13)} ${esc(pillItems.join(' • '))}</div>` : ''}
          <h2>${greetingByTime()}, ${esc(firstName)}!</h2>
          <p>${esc([state.profile.faculty, state.profile.university].filter(Boolean).join(' — ') || 'Workspace pribadi untuk mengatur mata kuliah, jadwal, presensi, tugas, catatan, dan portofolio.')}</p>
          <p class="daily-quote">“${esc(dailyQuote())}”</p>
        </div>
        <div class="hero-side" data-goto="settings" title="Klik untuk mengatur tanggal target ujian">
          <div class="label">${esc(state.profile.examTitle || 'Target UTS / UAS')}</div>
          <div class="countdown-num">${examDays === null ? '—' : examDays < 0 ? 'Lewat' : examDays === 0 ? 'Hari Ini' : examDays + ' hr'}</div>
          <div class="countdown-sub">${state.profile.examDate ? formatDateID(state.profile.examDate) : 'Atur tanggal di Profil'}</div>
        </div>
      </section>

      <section class="grid-4">
        <div class="kpi">
          <div>
            <div class="kpi-label">Tugas Aktif</div>
            <div class="kpi-val">${activeTasks.length}</div>
            <div class="kpi-foot">${totalTasks ? `${doneTasks} selesai (${pctDone}%)` : 'Belum ada tugas'}</div>
          </div>
          <div class="kpi-icon" style="background:var(--primary-soft);color:var(--primary);">${icon('check', 20)}</div>
        </div>
        <div class="kpi">
          <div>
            <div class="kpi-label">Deadline ≤ 7 Hari</div>
            <div class="kpi-val">${dueSoon.length}</div>
            <div class="kpi-foot">${dueSoon.length ? 'Prioritaskan minggu ini' : 'Tidak ada deadline mendesak'}</div>
          </div>
          <div class="kpi-icon" style="background:var(--amber-soft);color:var(--amber);">${icon('flame', 20)}</div>
        </div>
        <div class="kpi">
          <div>
            <div class="kpi-label">Kehadiran Rata-rata</div>
            <div class="kpi-val">${attAvg === null ? '—' : attAvg + '%'}</div>
            <div class="kpi-foot">${state.courses.length ? `${state.courses.length} MK • ${totalSks} SKS` : 'Belum ada mata kuliah'}</div>
          </div>
          <div class="kpi-icon" style="background:var(--success-soft);color:var(--success);">${icon('calendar', 20)}</div>
        </div>
        <div class="kpi">
          <div>
            <div class="kpi-label">Fokus & Portofolio</div>
            <div class="kpi-val">${state.portfolio.length} <span style="font-size:0.85rem;font-weight:600;color:var(--text-muted);">karya</span></div>
            <div class="kpi-foot">${state.studyMinutes} mnt fokus tercatat</div>
          </div>
          <div class="kpi-icon" style="background:var(--violet-soft);color:var(--violet);">${icon('briefcase', 20)}</div>
        </div>
      </section>

      <section class="bento-main">
        <div class="stack">
          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">${icon('clock', 18)} Deadline Terdekat</h3>
                <p class="card-sub">Centang langsung saat tugas beres</p>
              </div>
              <div style="display:flex;gap:8px;">
                <button class="btn btn-secondary btn-sm" type="button" data-goto="tasks">Lihat Semua</button>
                <button class="btn btn-primary btn-sm" type="button" id="dashAddTaskBtn">+ Tugas</button>
              </div>
            </div>
            ${filteredUpcoming.length ? filteredUpcoming.map(t => {
              const c = getCourse(t.courseId);
              const d = daysUntil(t.dueDate);
              const dueChip = d === null ? '' : d < 0 ? `<span class="chip chip-danger">Terlambat ${Math.abs(d)}h</span>` : d === 0 ? `<span class="chip chip-danger">Hari ini</span>` : d <= 3 ? `<span class="chip chip-warning">${d} hari lagi</span>` : `<span class="chip chip-neutral">${formatDateID(t.dueDate)}</span>`;
              return `
                <div class="item-row">
                  <button class="check-circle ${t.status === 'done' ? 'checked' : ''}" data-toggle-task="${t.id}" type="button" aria-label="Tandai selesai">${t.status === 'done' ? icon('tick', 13) : ''}</button>
                  <div class="color-bar" style="background:${c.color};"></div>
                  <div class="item-body">
                    <div class="item-title ${t.status === 'done' ? 'done' : ''}">${esc(t.title)}</div>
                    <div class="item-meta">
                      <span style="color:${c.color};font-weight:700;">${esc(c.name)}</span>
                      <span>• ${esc(t.type)}</span>
                    </div>
                  </div>
                  ${dueChip}
                </div>
              `;
            }).join('') : `
              <div class="empty">
                <strong>Belum ada tugas</strong>
                <p>Tambahkan tugas baru saat perkuliahan dan penugasan dimulai.</p>
                <button class="btn btn-primary btn-sm" type="button" id="emptyDashAddTaskBtn">+ Tambah Tugas Pertama</button>
              </div>
            `}
          </div>

          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">${icon('book', 18)} Progres Presensi Mata Kuliah</h3>
                <p class="card-sub">Klik baris untuk membuka detail atau mengatur jadwal & ruang</p>
              </div>
              <button class="btn btn-secondary btn-sm" type="button" data-goto="courses">Kelola MK</button>
            </div>
            ${state.courses.length ? `
              <div style="display:flex;flex-direction:column;gap:12px;">
                ${state.courses.map(c => {
                  const st = calcAttendance(c);
                  const pct = st.pct === null ? 0 : st.pct;
                  return `
                    <div style="cursor:pointer;" data-open-course="${c.id}">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:5px;">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                          <span class="chip-dot" style="background:${c.color};"></span>
                          <span style="font-size:0.83rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(c.name)}</span>
                        </div>
                        <span style="font-size:0.75rem;font-weight:700;color:${pct < 80 && st.recorded > 0 ? 'var(--danger)' : 'var(--text-secondary)'};flex-shrink:0;">
                          ${st.pct === null ? '0/16 (belum dimulai)' : `${st.pct}% • ${st.present}/${st.recorded}`}
                        </span>
                      </div>
                      <div class="progress-track">
                        <div class="progress-fill" style="width:${pct}%;background:${c.color};"></div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : `
              <div class="empty">
                <strong>Belum ada mata kuliah</strong>
                <p>Tambahkan mata kuliah terlebih dahulu untuk memantau jadwal dan presensi.</p>
                <button class="btn btn-primary btn-sm" type="button" data-goto="courses">+ Tambah Mata Kuliah</button>
              </div>
            `}
          </div>
        </div>

        <div class="stack">
          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">${icon('calendar', 18)} Kuliah Hari Ini (${today})</h3>
                <p class="card-sub">${todayClasses.length} jadwal terjadwal</p>
              </div>
              <button class="btn btn-ghost btn-sm" type="button" data-goto="schedule">Ubah</button>
            </div>
            ${todayClasses.length ? todayClasses.map(c => `
              <div class="item-row" style="cursor:pointer;" data-open-course="${c.id}">
                <div class="color-bar" style="background:${c.color};"></div>
                <div class="item-body">
                  <div class="item-title">${esc(c.name)}</div>
                  <div class="item-meta">
                    <strong>${esc(c.startTime)}–${esc(c.endTime)}</strong>
                    <span>• ${esc(c.room || 'Ruang belum diatur')}</span>
                  </div>
                </div>
              </div>
            `).join('') : `<div class="empty" style="padding:24px 12px;"><strong>Tidak ada kelas hari ${today}</strong><p>Waktu pas buat baca catatan atau merapikan agenda kuliah.</p></div>`}
          </div>

          <div class="card">
            <div class="card-header" style="margin-bottom:10px;">
              <div>
                <h3 class="card-title">${icon('target', 18)} Fokus Belajar (Pomodoro)</h3>
                <p class="card-sub">${state.studySessions} sesi selesai • ${state.studyMinutes} menit total</p>
              </div>
              <div style="display:flex;gap:5px;">
                <button class="pill-btn ${pomoMode === 'focus' ? 'active' : ''}" type="button" data-pomo-mode="focus" style="padding:4px 9px;font-size:0.71rem;">25m</button>
                <button class="pill-btn ${pomoMode === 'break' ? 'active' : ''}" type="button" data-pomo-mode="break" style="padding:4px 9px;font-size:0.71rem;">5m</button>
              </div>
            </div>
            <div class="timer-ring-wrap">
              <div class="timer-svg-box">
                <svg width="112" height="112" viewBox="0 0 112 112">
                  <circle cx="56" cy="56" r="${r}" stroke="var(--bg-subtle)" stroke-width="8" fill="none"/>
                  <circle id="pomoProgress" cx="56" cy="56" r="${r}" stroke="${pomoMode === 'focus' ? 'var(--primary)' : 'var(--success)'}" stroke-width="8" stroke-linecap="round" fill="none" stroke-dasharray="${circ}" stroke-dashoffset="${dashOffset}"/>
                </svg>
                <div class="timer-center">
                  <strong id="pomoDigits">${mm}:${ss}</strong>
                  <span id="pomoModeLabel">${pomoMode === 'focus' ? 'Fokus' : 'Istirahat'}</span>
                </div>
              </div>
              <div style="display:flex;flex-direction:column;gap:8px;flex:1;min-width:140px;">
                <button class="btn btn-primary btn-sm" id="pomoToggleBtn" type="button">${icon(pomoRunning ? 'pause' : 'play', 14)} ${pomoRunning ? 'Jeda' : 'Mulai Fokus'}</button>
                <button class="btn btn-secondary btn-sm" id="pomoResetBtn" type="button">${icon('reset', 14)} Reset</button>
                <button class="btn btn-ghost btn-sm" type="button" data-goto="notes">${icon('note', 14)} Buka Catatan</button>
              </div>
            </div>
          </div>

          ${(() => {
            const pinned = state.notes.find(n => n.pinned);
            if (!pinned) return '';
            return `
              <div class="card" style="background:linear-gradient(180deg, color-mix(in srgb, var(--amber-soft) 50%, var(--bg-elevated)), var(--bg-elevated));border-color:color-mix(in srgb, var(--amber) 40%, var(--border));">
                <div class="card-header" style="margin-bottom:8px;">
                  <h3 class="card-title" style="font-size:0.9rem;">${icon('pin', 16)} ${esc(pinned.title)}</h3>
                  <button class="btn btn-ghost btn-sm" type="button" data-goto="notes">Edit</button>
                </div>
                <p class="note-content" style="display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden;">${esc(pinned.content)}</p>
              </div>
            `;
          })()}
        </div>
      </section>
    `;
  }

 function dailyQuote() {
  const quotes = [
    "Tak semua proses melahirkan tepuk tangan, sebagian hanya mengajarkan keteguhan.",
    "Tidak harus selalu sempurna, yang penting terus berkembang dan berusaha.",
    "Jangan sampai kehilangan arah, meskipun kamu sedang lelah.",
    "Tidak harus menjadi yang tercepat, cukup jangan sampai berhenti di tempat.",
    "Jangan terlalu sibuk mengejar tempat di dunia, hingga lupa mempersiapkan sesuatu yang layak dibawa untuk dunia.",
    "Jangan hanya menjadi bagian dari perubahan, namun jadilah alasan terjadinya perubahan.",
    "Ilmu bukan tentang seberapa tinggi kita berdiri, melainkan seberapa luas kita memahami."
  ];

  return quotes[new Date().getDay()];
}
  /* ---------- VIEW 2: COURSES (Tanpa template bawaan) ---------- */
  function viewCourses() {
    const q = searchQuery.trim().toLowerCase();
    const list = state.courses.filter(c =>
      !q ||
      c.name.toLowerCase().includes(q) ||
      (c.lecturer || '').toLowerCase().includes(q) ||
      (c.coreConcepts || '').toLowerCase().includes(q)
    );
    const totalSks = state.courses.reduce((a, c) => a + (Number(c.sks) || 0), 0);

    return `
      <div class="card-header" style="margin-bottom:18px;">
        <div>
          <h3 class="card-title" style="font-size:1.08rem;">Daftar Mata Kuliah (${state.courses.length} MK • ${totalSks} SKS)</h3>
          <p class="card-sub">Tambahkan dan kelola mata kuliah sesuai KRS / semester Anda</p>
        </div>
        <button class="btn btn-primary" id="addCourseBtn" type="button">+ Tambah Mata Kuliah</button>
      </div>

      ${list.length ? `
        <div class="grid-3">
          ${list.map(c => {
            const st = calcAttendance(c);
            const tCount = state.tasks.filter(t => t.courseId === c.id && t.status !== 'done').length;
            const nCount = state.notes.filter(n => n.courseId === c.id).length;
            return `
              <article class="course-card">
                <div class="course-card-accent" style="background:${c.color};"></div>
                <div class="course-top">
                  <div class="course-icon" style="background:${c.color};">${icon(c.icon || 'book', 20)}</div>
                  <div style="min-width:0;flex:1;">
                    <div style="display:flex;align-items:center;gap:6px;margin-bottom:3px;flex-wrap:wrap;">
                      <span class="chip chip-neutral" style="padding:2px 8px;font-size:0.67rem;">${esc(c.code || 'MK')}</span>
                      <span class="chip chip-primary" style="padding:2px 8px;font-size:0.67rem;">${c.sks || 2} SKS</span>
                    </div>
                    <h4 class="course-name">${esc(c.name)}</h4>
                    ${c.role ? `<div class="course-role">${esc(c.role)}</div>` : ''}
                  </div>
                </div>
                <div style="font-size:0.78rem;color:var(--text-secondary);line-height:1.5;">
                  <div><strong>Dosen:</strong> ${esc(c.lecturer || 'Belum diisi')}</div>
                  <div><strong>Jadwal:</strong> ${esc(c.day)} • ${esc(c.startTime)}–${esc(c.endTime)}</div>
                  <div><strong>Ruang:</strong> ${esc(c.room || 'Belum diatur')}</div>
                </div>
                ${c.coreConcepts ? `<p style="margin:0;font-size:0.78rem;color:var(--text-muted);line-height:1.5;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;">${esc(c.coreConcepts)}</p>` : ''}
                <div class="course-stats">
                  <div><strong style="color:${c.color};">${st.pct === null ? '—' : st.pct + '%'}</strong><span>Presensi</span></div>
                  <div><strong>${tCount}</strong><span>Tugas Aktif</span></div>
                  <div><strong>${nCount}</strong><span>Catatan</span></div>
                </div>
                <div style="display:flex;gap:8px;margin-top:auto;">
                  <button class="btn btn-secondary btn-sm" style="flex:1;" type="button" data-open-course="${c.id}">Detail & Edit</button>
                  ${c.link ? `<a class="btn btn-ghost btn-sm" href="${esc(c.link)}" target="_blank" rel="noopener">${icon('link', 14)} LMS</a>` : ''}
                </div>
              </article>
            `;
          }).join('')}
        </div>
      ` : `
        <div class="empty" style="margin-top:16px;">
          <strong>${q ? 'Mata kuliah tidak ditemukan' : 'Belum ada mata kuliah'}</strong>
          <p>${q ? 'Coba kata kunci lain atau hapus filter pencarian.' : 'Klik tombol "+ Tambah Mata Kuliah" untuk mengisi mata kuliah Anda sendiri.'}</p>
          ${!q ? `<button class="btn btn-primary btn-sm" type="button" id="emptyAddCourseBtn">+ Tambah Mata Kuliah</button>` : ''}
        </div>
      `}
    `;
  }

  /* ---------- VIEW 3: SCHEDULE & ATTENDANCE ---------- */
  function viewSchedule() {
    const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const today = todayDayName();

    return `
      <div class="stack">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">${icon('calendar', 18)} Jadwal Kuliah Mingguan</h3>
              <p class="card-sub">Klik kartu kelas untuk ubah hari, jam, ruang, atau link kuliah daring</p>
            </div>
            <button class="btn btn-primary btn-sm" type="button" id="schedAddCourseBtn">+ Tambah Jadwal</button>
          </div>
          <div class="grid-3">
            ${days.map(day => {
              const items = state.courses
                .filter(c => c.day === day)
                .sort((a, b) => (a.startTime || '').localeCompare(b.startTime || ''));
              return `
                <div class="day-col ${day === today ? 'today' : ''}">
                  <h4>
                    <span>${day}</span>
                    ${day === today ? `<span class="chip chip-primary" style="padding:2px 8px;font-size:0.65rem;">Hari Ini</span>` : `<span style="font-size:0.7rem;color:var(--text-muted);">${items.length} MK</span>`}
                  </h4>
                  ${items.length ? items.map(c => `
                    <div class="sched-pill" style="border-left-color:${c.color};cursor:pointer;" data-open-course="${c.id}">
                      <strong>${esc(c.name)}</strong>
                      <span>${esc(c.startTime)}–${esc(c.endTime)} • ${esc(c.room || 'Ruang belum diatur')}</span>
                      ${c.lecturer ? `<span style="margin-top:2px;color:var(--text-secondary);">${esc(c.lecturer)}</span>` : ''}
                    </div>
                  `).join('') : `<div style="font-size:0.76rem;color:var(--text-muted);padding:10px 4px;">Tidak ada jadwal kuliah</div>`}
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">${icon('check', 18)} Tracker Presensi 16 Pertemuan</h3>
              <p class="card-sub">Klik kotak pertemuan untuk mengganti status: <strong>Kosong → H (Hadir) → I (Izin) → S (Sakit) → A (Alpa)</strong></p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;font-size:0.72rem;font-weight:700;">
              <span class="chip chip-success">H = Hadir</span>
              <span class="chip chip-warning">I = Izin</span>
              <span class="chip chip-info">S = Sakit</span>
              <span class="chip chip-danger">A = Alpa</span>
              ${state.courses.length ? `<button class="btn btn-danger btn-sm" type="button" id="resetAllAttBtn">${icon('reset', 13)} Reset Presensi</button>` : ''}
            </div>
          </div>
          ${state.courses.length ? `
            <div class="att-table-wrap">
              <table class="att-grid">
                <thead>
                  <tr>
                    <th>Mata Kuliah</th>
                    ${Array.from({ length: 16 }, (_, i) => `<th>P${i + 1}</th>`).join('')}
                    <th>Persen</th>
                  </tr>
                </thead>
                <tbody>
                  ${state.courses.map(c => {
                    const arr = Array.isArray(c.attendance) ? c.attendance : Array(16).fill(0);
                    const st = calcAttendance(c);
                    const labels = ['·', 'H', 'I', 'S', 'A'];
                    return `
                      <tr class="att-row">
                        <td>
                          <div style="display:flex;align-items:center;gap:8px;">
                            <span class="chip-dot" style="background:${c.color};"></span>
                            <span style="font-size:0.79rem;font-weight:700;line-height:1.25;">${esc(c.name)}</span>
                          </div>
                        </td>
                        ${Array.from({ length: 16 }, (_, i) => {
                          const v = arr[i] || 0;
                          return `<td><button class="att-dot ${v ? 's' + v : ''}" type="button" data-att="${c.id}:${i}" title="${esc(c.name)} - Pertemuan ${i + 1}">${labels[v]}</button></td>`;
                        }).join('')}
                        <td>
                          <span class="chip ${st.pct === null ? 'chip-neutral' : st.pct >= 80 ? 'chip-success' : 'chip-danger'}">${st.pct === null ? '—' : st.pct + '%'}</span>
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
            <p style="margin:10px 0 0;font-size:0.75rem;color:var(--text-muted);">Indikator target ≥ 80% bersifat pengingat internal aplikasi; selalu sesuaikan dengan aturan presensi resmi masing-masing dosen.</p>
          ` : `<div class="empty"><strong>Belum ada mata kuliah untuk presensi</strong><p>Tambahkan mata kuliah terlebih dahulu di menu Mata Kuliah.</p></div>`}
        </div>
      </div>
    `;
  }

  /* ---------- VIEW 4: TASKS ---------- */
  function getFilteredTasks() {
    const q = searchQuery.trim().toLowerCase();
    return state.tasks.filter(t => {
      if (taskFilterCourse !== 'all' && t.courseId !== taskFilterCourse) return false;
      if (taskFilterStatus !== 'all' && t.status !== taskFilterStatus) return false;
      if (q) {
        const match = t.title.toLowerCase().includes(q)
          || (t.notes || '').toLowerCase().includes(q)
          || (t.type || '').toLowerCase().includes(q)
          || getCourse(t.courseId).name.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    }).sort((a, b) => {
      if (a.status === 'done' && b.status !== 'done') return 1;
      if (a.status !== 'done' && b.status === 'done') return -1;
      return (a.dueDate || '9999-99-99').localeCompare(b.dueDate || '9999-99-99');
    });
  }

  function viewTasks() {
    const list = getFilteredTasks();
    const cols = [
      { id: 'todo', title: 'Belum Mulai', color: 'var(--text-muted)' },
      { id: 'doing', title: 'Dikerjakan', color: 'var(--primary)' },
      { id: 'review', title: 'Revisi / Review', color: 'var(--violet)' },
      { id: 'done', title: 'Selesai', color: 'var(--success)' }
    ];

    return `
      <div class="card-header" style="margin-bottom:14px;">
        <div>
          <h3 class="card-title" style="font-size:1.08rem;">Manajemen Tugas, Observasi & Ujian</h3>
          <p class="card-sub">Menampilkan ${list.length} dari ${state.tasks.length} agenda</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <div style="display:flex;background:var(--bg-subtle);padding:3px;border-radius:11px;border:1px solid var(--border);">
            <button class="pill-btn ${taskViewMode === 'list' ? 'active' : ''}" type="button" data-task-mode="list" style="border:0;padding:5px 11px;">Daftar</button>
            <button class="pill-btn ${taskViewMode === 'kanban' ? 'active' : ''}" type="button" data-task-mode="kanban" style="border:0;padding:5px 11px;">Kanban</button>
          </div>
          <button class="btn btn-primary btn-sm" type="button" id="addTaskBtn">+ Tugas Baru</button>
        </div>
      </div>

      <div class="filter-bar">
        <select id="taskCourseFilter" style="padding:7px 12px;border-radius:11px;border:1px solid var(--border);background:var(--bg-elevated);font-size:0.8rem;font-weight:600;">
          <option value="all" ${taskFilterCourse === 'all' ? 'selected' : ''}>Semua Mata Kuliah</option>
          ${state.courses.map(c => `<option value="${c.id}" ${taskFilterCourse === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
          <option value="umum" ${taskFilterCourse === 'umum' ? 'selected' : ''}>Umum / Lintas MK</option>
        </select>
        ${[['all', 'Semua Status'], ['todo', 'Belum Mulai'], ['doing', 'Dikerjakan'], ['review', 'Revisi'], ['done', 'Selesai']].map(([id, lbl]) => `
          <button class="pill-btn ${taskFilterStatus === id ? 'active' : ''}" type="button" data-task-status="${id}">${lbl}</button>
        `).join('')}
      </div>

      ${taskViewMode === 'list' ? `
        <div class="card">
          ${list.length ? list.map(t => {
            const c = getCourse(t.courseId);
            const p = priorityInfo(t.priority);
            const s = statusInfo(t.status);
            const subs = Array.isArray(t.subtasks) ? t.subtasks : [];
            const subDone = subs.filter(x => x.done).length;
            const d = daysUntil(t.dueDate);
            return `
              <div class="item-row" style="align-items:flex-start;">
                <button class="check-circle ${t.status === 'done' ? 'checked' : ''}" style="margin-top:2px;" data-toggle-task="${t.id}" type="button" aria-label="Tandai selesai">${t.status === 'done' ? icon('tick', 13) : ''}</button>
                <div class="color-bar" style="background:${c.color};"></div>
                <div class="item-body">
                  <div class="item-title ${t.status === 'done' ? 'done' : ''}">
                    <span>${esc(t.title)}</span>
                    <span class="chip ${p.cls}" style="padding:2px 8px;font-size:0.67rem;">${p.label}</span>
                    <span class="chip ${s.cls}" style="padding:2px 8px;font-size:0.67rem;">${s.label}</span>
                  </div>
                  <div class="item-meta" style="margin-bottom:${t.notes || subs.length ? '6px' : '0'};">
                    <span style="color:${c.color};font-weight:700;">${esc(c.name)}</span>
                    <span>• ${esc(t.type)}</span>
                    <span>• ${formatDateID(t.dueDate)}${t.dueTime ? ' (' + esc(t.dueTime) + ')' : ''}${d !== null && t.status !== 'done' ? (d < 0 ? ' — lewat' : d === 0 ? ' — hari ini' : ` — ${d}h lagi`) : ''}</span>
                  </div>
                  ${t.notes ? `<div style="font-size:0.78rem;color:var(--text-secondary);line-height:1.45;">${esc(t.notes)}</div>` : ''}
                  ${subs.length ? `
                    <div style="margin-top:8px;display:flex;align-items:center;gap:10px;">
                      <div class="progress-track" style="flex:1;max-width:200px;height:6px;">
                        <div class="progress-fill" style="width:${Math.round((subDone / subs.length) * 100)}%;background:${c.color};"></div>
                      </div>
                      <span style="font-size:0.71rem;font-weight:700;color:var(--text-muted);">${subDone}/${subs.length} subtugas</span>
                    </div>
                  ` : ''}
                </div>
                <div style="display:flex;gap:5px;flex-shrink:0;">
                   ${t.link ? `<a class="icon-btn" href="${esc(t.link)}" target="_blank" rel="noopener" style="width:32px;height:32px;border-radius:9px;" title="Buka tautan">${icon('link', 14)}</a>` : ''}
                  <button class="icon-btn" type="button" data-edit-task="${t.id}" style="width:32px;height:32px;border-radius:9px;" title="Edit">${icon('edit', 14)}</button>
                  <button class="icon-btn" type="button" data-del-task="${t.id}" style="width:32px;height:32px;border-radius:9px;color:var(--danger);" title="Hapus">${icon('trash', 14)}</button>
                </div>
              </div>
            `;
          }).join('') : `<div class="empty"><strong>Belum ada tugas</strong><p>Tambahkan tugas baru untuk mulai melacak tenggat waktu.</p><button class="btn btn-primary btn-sm" type="button" id="emptyAddTaskBtn">+ Tambah Tugas</button></div>`}
        </div>
      ` : `
        <div class="kanban">
          ${cols.map(col => {
            const colItems = list.filter(t => t.status === col.id);
            return `
              <div class="kanban-col">
                <div class="kanban-head">
                  <span style="display:flex;align-items:center;gap:7px;"><span class="chip-dot" style="background:${col.color};"></span>${col.title}</span>
                  <span class="chip chip-neutral">${colItems.length}</span>
                </div>
                ${colItems.map(t => {
                  const c = getCourse(t.courseId);
                  const p = priorityInfo(t.priority);
                  return `
                    <div class="k-card" style="border-top:3px solid ${c.color};">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                        <span class="chip ${p.cls}" style="padding:2px 7px;font-size:0.65rem;">${p.label}</span>
                        <span style="font-size:0.7rem;color:var(--text-muted);font-weight:600;">${formatDateID(t.dueDate)}</span>
                      </div>
                      <div style="font-size:0.85rem;font-weight:700;line-height:1.35;">${esc(t.title)}</div>
                      <div style="font-size:0.72rem;color:${c.color};font-weight:700;">${esc(c.name)}</div>
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-top:2px;">
                        <select data-move-task="${t.id}" style="padding:4px 7px;border-radius:8px;border:1px solid var(--border);background:var(--bg-subtle);font-size:0.71rem;font-weight:600;">
                          ${cols.map(opt => `<option value="${opt.id}" ${t.status === opt.id ? 'selected' : ''}>→ ${opt.title}</option>`).join('')}
                        </select>
                        <button class="icon-btn" type="button" data-edit-task="${t.id}" style="width:28px;height:28px;border-radius:8px;">${icon('edit', 13)}</button>
                      </div>
                    </div>
                  `;
                }).join('') || `<div style="font-size:0.75rem;color:var(--text-muted);text-align:center;padding:24px 8px;">Kosong</div>`}
              </div>
            `;
          }).join('')}
        </div>
      `}
    `;
  }

  /* ---------- VIEW 5: NOTES ---------- */
  function viewNotes() {
    const q = searchQuery.trim().toLowerCase();
    const tags = ['Notes for Me', 'Catatan Kelas', 'Rangkuman Ujian', 'Ide Tugas', 'Refleksi'];
    const list = state.notes
      .filter(n => {
        if (noteFilterTag !== 'all' && n.tag !== noteFilterTag) return false;
        if (noteFilterCourse !== 'all' && n.courseId !== noteFilterCourse) return false;
        if (q && !(n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q))) return false;
        return true;
      })
      .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (b.updatedAt || '').localeCompare(a.updatedAt || ''));

    return `
      <div class="stack">
        <div class="card-header" style="margin:0;">
          <div>
            <h3 class="card-title" style="font-size:1.08rem;">Catatan Kuliah & Refleksi (${state.notes.length})</h3>
            <p class="card-sub">Tulis catatan sendiri dan sematkan catatan penting ke Beranda</p>
          </div>
          <button class="btn btn-primary btn-sm" type="button" id="addNoteBtn">+ Catatan Baru</button>
        </div>

        <div class="filter-bar" style="margin-bottom:4px;">
          <button class="pill-btn ${noteFilterTag === 'all' ? 'active' : ''}" type="button" data-note-tag="all">Semua Tag</button>
          ${tags.map(tg => `<button class="pill-btn ${noteFilterTag === tg ? 'active' : ''}" type="button" data-note-tag="${tg}">${tg}</button>`).join('')}
          <select id="noteCourseFilter" style="padding:7px 12px;border-radius:11px;border:1px solid var(--border);background:var(--bg-elevated);font-size:0.79rem;font-weight:600;margin-left:auto;">
            <option value="all" ${noteFilterCourse === 'all' ? 'selected' : ''}>Semua MK</option>
            <option value="umum" ${noteFilterCourse === 'umum' ? 'selected' : ''}>Umum / Lintas MK</option>
            ${state.courses.map(c => `<option value="${c.id}" ${noteFilterCourse === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
          </select>
        </div>

        ${list.length ? `
          <div class="grid-2">
            ${list.map(n => {
              const c = getCourse(n.courseId);
              return `
                <article class="note-card ${n.pinned ? 'pinned' : ''}">
                  <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                    <div style="min-width:0;">
                      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
                        <span class="chip ${n.tag === 'Notes for Me' ? 'chip-warning' : 'chip-primary'}" style="padding:2px 8px;font-size:0.67rem;">${esc(n.tag)}</span>
                        <span class="chip chip-neutral" style="padding:2px 8px;font-size:0.67rem;"><span class="chip-dot" style="background:${c.color};"></span>${esc(c.name)}</span>
                      </div>
                      <h4 style="margin:0;font-size:0.95rem;font-weight:800;line-height:1.3;">${esc(n.title)}</h4>
                    </div>
                    <div style="display:flex;gap:4px;flex-shrink:0;">
                      <button class="icon-btn" type="button" data-pin-note="${n.id}" style="width:30px;height:30px;border-radius:8px;color:${n.pinned ? 'var(--amber)' : 'var(--text-muted)'};" title="${n.pinned ? 'Lepas sematan' : 'Sematkan'}">${icon('pin', 14)}</button>
                      <button class="icon-btn" type="button" data-edit-note="${n.id}" style="width:30px;height:30px;border-radius:8px;" title="Edit">${icon('edit', 14)}</button>
                      <button class="icon-btn" type="button" data-del-note="${n.id}" style="width:30px;height:30px;border-radius:8px;color:var(--danger);" title="Hapus">${icon('trash', 14)}</button>
                    </div>
                  </div>
                  <p class="note-content">${esc(n.content)}</p>
                  <div style="font-size:0.71rem;color:var(--text-muted);margin-top:auto;">Diperbarui: ${formatDateID(n.updatedAt)}</div>
                </article>
              `;
            }).join('')}
          </div>
        ` : `
          <div class="empty">
            <strong>Belum ada catatan</strong>
            <p>Klik "+ Catatan Baru" untuk mulai mencatat poin penting perkuliahan.</p>
            <button class="btn btn-primary btn-sm" type="button" id="emptyAddNoteBtn">+ Catatan Baru</button>
          </div>
        `}
      </div>
    `;
  }

  /* ---------- VIEW 6: PORTFOLIO & DYNAMIC USER CHECKLIST ---------- */
  function viewPortfolio() {
    const items = state.workflowItems;
    const checkedCount = items.filter(x => x.done).length;
    const pct = items.length ? Math.round((checkedCount / items.length) * 100) : 0;

    return `
      <div class="bento-main" style="margin-top:0;">
        <div class="stack">
          <div class="card-header" style="margin-bottom:0;">
            <div>
              <h3 class="card-title" style="font-size:1.08rem;">Etalase Portofolio</h3>
              <p class="card-sub">Simpan dan kelola karya, proyek, atau tautan tugas kuliah Anda</p>
            </div>
            <button class="btn btn-primary btn-sm" type="button" id="addPortfolioBtn">+ Tambah Karya</button>
          </div>
          ${state.portfolio.length ? `
            <div class="grid-2">
              ${state.portfolio.map(p => `
                <article class="course-card" style="padding:18px;">
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                    <span class="chip ${p.status === 'Selesai' ? 'chip-success' : 'chip-warning'}" style="padding:2px 9px;font-size:0.68rem;">${esc(p.status)}</span>
                    <div style="display:flex;gap:4px;">
                      <button class="icon-btn" type="button" data-edit-port="${p.id}" style="width:28px;height:28px;border-radius:8px;">${icon('edit', 13)}</button>
                      <button class="icon-btn" type="button" data-del-port="${p.id}" style="width:28px;height:28px;border-radius:8px;color:var(--danger);">${icon('trash', 13)}</button>
                    </div>
                  </div>
                  <h4 style="margin:0;font-size:0.95rem;font-weight:800;line-height:1.35;">${esc(p.title)}</h4>
                  <div style="font-size:0.73rem;font-weight:700;color:var(--primary);">${esc(p.category)}</div>
                  <p style="margin:0;font-size:0.8rem;color:var(--text-secondary);line-height:1.5;">${esc(p.summary)}</p>
                  <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:auto;">
                    ${(p.courses || []).map(cid => {
                      const c = getCourse(cid);
                      return `<span class="chip chip-neutral" style="padding:2px 7px;font-size:0.66rem;"><span class="chip-dot" style="background:${c.color};"></span>${esc(c.name)}</span>`;
                    }).join('')}
                  </div>
                  ${p.link ? `<a class="btn btn-secondary btn-sm" href="${esc(p.link)}" target="_blank" rel="noopener">${icon('link', 14)} Buka File / Tautan</a>` : ''}
                </article>
              `).join('')}
            </div>
          ` : `
            <div class="empty">
              <strong>Belum ada karya portofolio</strong>
              <p>Klik "+ Tambah Karya" untuk menambahkan tautan dokumen, desain, atau proyek Anda.</p>
            </div>
          `}
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">${icon('layers', 18)} Checklist Alur</h3>
              <p class="card-sub">Tambahkan dan kelola daftar checklist Anda sendiri</p>
            </div>
            <span class="chip chip-primary">${checkedCount}/${items.length}</span>
          </div>

          <form id="addChecklistForm" class="checklist-add-box">
            <div class="field">
              <label for="checklistTitleInput">Judul Item Checklist</label>
              <input id="checklistTitleInput" name="title" type="text" required placeholder="mis. Susun kerangka laporan observasi" />
            </div>
            <div class="field">
              <label for="checklistDescInput">Catatan / Keterangan (opsional)</label>
              <input id="checklistDescInput" name="desc" type="text" placeholder="Detail singkat langkah atau target" />
            </div>
            <div style="display:flex;justify-content:flex-end;gap:8px;">
              <button class="btn btn-primary btn-sm" type="submit">+ Tambah ke Checklist</button>
            </div>
          </form>

          <div class="progress-track" style="margin-bottom:14px;">
            <div class="progress-fill" style="width:${pct}%;background:var(--success);"></div>
          </div>

          ${items.length ? `
            <div style="display:flex;flex-direction:column;gap:10px;">
              ${items.map((item, idx) => {
                const done = !!item.done;
                return `
                  <div class="step-item ${done ? 'done' : ''}">
                    <button class="step-num" type="button" data-toggle-step="${item.id}" title="Tandai selesai">${done ? icon('tick', 14) : idx + 1}</button>
                    <div class="step-body">
                      <div class="step-title" style="font-size:0.86rem;font-weight:800;margin-bottom:2px;">${esc(item.title)}</div>
                      ${item.desc ? `<div style="font-size:0.78rem;color:var(--text-secondary);line-height:1.45;">${esc(item.desc)}</div>` : ''}
                    </div>
                    <button class="icon-btn" type="button" data-del-step="${item.id}" style="width:28px;height:28px;border-radius:8px;color:var(--danger);" title="Hapus item">${icon('trash', 13)}</button>
                  </div>
                `;
              }).join('')}
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
              <button class="btn btn-ghost btn-sm" type="button" id="uncheckStepsBtn">${icon('reset', 14)} Lepas Semua Centang</button>
              <button class="btn btn-danger btn-sm" type="button" id="clearAllStepsBtn">${icon('trash', 14)} Hapus Semua Checklist</button>
            </div>
          ` : `
            <div class="empty" style="padding:24px 14px;">
              <strong>Checklist masih kosong</strong>
              <p>Gunakan form di atas untuk menambahkan item checklist sesuai kebutuhan Anda.</p>
            </div>
          `}
        </div>
      </div>
    `;
  }

  /* ---------- VIEW 7: SETTINGS, PROFILE & BACKUP ---------- */
  function viewSettings() {
    const p = state.profile;
    return `
      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">${icon('users', 18)} Profil Mahasiswa & Target Semester</h3>
              <p class="card-sub">Perubahan disimpan otomatis di perangkat ini</p>
            </div>
          </div>
          <form id="profileForm" class="form-grid">
            <div class="field full">
              <label>Nama Lengkap</label>
              <input name="name" value="${esc(p.name)}" placeholder="Nama lengkap Anda" />
            </div>
            <div class="field">
              <label>NIM</label>
              <input name="nim" value="${esc(p.nim)}" placeholder="Nomor Induk Mahasiswa" />
            </div>
            <div class="field">
              <label>Offering / Kelas</label>
              <input name="offering" value="${esc(p.offering)}" placeholder="mis. Offering A" />
            </div>
            <div class="field">
              <label>Program Studi</label>
              <input name="prodi" value="${esc(p.prodi)}" placeholder="Program studi" />
            </div>
            <div class="field">
              <label>Fakultas</label>
              <input name="faculty" value="${esc(p.faculty)}" placeholder="Fakultas" />
            </div>
            <div class="field full">
              <label>Universitas</label>
              <input name="university" value="${esc(p.university)}" placeholder="Nama universitas" />
            </div>
            <div class="field">
              <label>Semester</label>
              <input name="semester" value="${esc(p.semester)}" placeholder="mis. Semester 1" />
            </div>
            <div class="field">
              <label>Target IPK</label>
              <input name="targetGpa" value="${esc(p.targetGpa)}" placeholder="mis. 3.85" />
            </div>
            <div class="field full">
              <label>Dosen Pembimbing Akademik (opsional)</label>
              <input name="advisor" value="${esc(p.advisor)}" placeholder="Isi nama dosen PA" />
            </div>
            <div class="field">
              <label>Nama Countdown Target</label>
              <input name="examTitle" value="${esc(p.examTitle)}" />
            </div>
            <div class="field">
              <label>Tanggal Target</label>
              <input name="examDate" type="date" value="${esc(p.examDate)}" />
            </div>
            <div class="field full" style="display:flex;justify-content:flex-end;margin-top:4px;">
              <button class="btn btn-primary" type="submit">Simpan Profil</button>
            </div>
          </form>
        </div>

        <div class="stack">
          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">${icon('download', 18)} Backup & Pindah Perangkat</h3>
                <p class="card-sub">Simpan atau pulihkan data workspace melalui file JSON</p>
              </div>
            </div>
            <p style="font-size:0.83rem;color:var(--text-secondary);line-height:1.55;margin:0 0 14px;">
              Seluruh data tersimpan lokal di browser ini (<em>localStorage</em>). Ekspor file backup <strong>.json</strong> secara berkala untuk mengamankan data atau memindahkannya ke perangkat lain.
            </p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button class="btn btn-primary" type="button" id="exportJsonBtn">${icon('download', 16)} Ekspor Backup JSON</button>
              <button class="btn btn-secondary" type="button" id="importJsonBtn">${icon('upload', 16)} Impor JSON</button>
              <input type="file" id="importFileInput" accept="application/json" style="display:none;" />
              <button class="btn btn-secondary" type="button" id="exportCsvBtn">${icon('note', 16)} Ekspor Tugas CSV</button>
              <button class="btn btn-secondary" type="button" id="printBtn">${icon('print', 16)} Cetak / Simpan PDF</button>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">${icon('reset', 18)} Reset Semester & Tampilan</h3>
                <p class="card-sub">Kelola status awal semester atau kosongkan seluruh data</p>
              </div>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button class="btn btn-secondary" type="button" id="settingsThemeBtn">${icon(state.theme === 'dark' ? 'sun' : 'moon', 16)} Mode ${state.theme === 'dark' ? 'Terang' : 'Gelap'}</button>
              <button class="btn btn-secondary" type="button" id="resetSemesterBtn">${icon('reset', 16)} Reset Awal Semester</button>
              <button class="btn btn-danger" type="button" id="wipeAllBtn">${icon('trash', 16)} Kosongkan Semua</button>
            </div>
          </div>
          <div class="card app-about">
  <div class="card-header">
    <div>
      <h3 class="card-title">
        ${icon('spark', 18)} Tentang Aplikasi
      </h3>
      <p class="card-sub">Informasi pengembangan aplikasi</p>
    </div>
  </div>

  <div class="about-brand">
    <div class="about-logo">
    <strong>
      ${icon('logo', 26)} Academic Hub
    </strong>
    </div>

    <div>
      <span class="about-version">v1.0.0</span>
    </div>
  </div>

  <h4 class="about-description">
    Academic Hub adalah workspace pribadi untuk membantu mahasiswa
    mengelola jadwal, presensi, tugas, catatan, dan portofolio
    dalam satu tempat.
  </h4>

  <div class="about-developer">
    <span>Developed by</span>
    <strong>Ahmadkabirkhoirani</strong>
  </div>
</div>
        </div>
      </div>
    `;
  }

  /* ---------- Modals: Course, Task, Note, Portfolio, Quick Add ---------- */
  function openQuickAddModal() {
    openModal({
      title: 'Tambah Cepat',
      maxWidth: '420px',
      bodyHtml: `
        <div class="stack" style="gap:10px;">
          <button class="item-row" style="width:100%;text-align:left;" type="button" id="qaTask">
            <div class="kpi-icon" style="background:var(--primary-soft);color:var(--primary);">${icon('check', 18)}</div>
            <div class="item-body"><div class="item-title">Tugas / Ujian / Observasi</div><div class="item-meta">Catat deadline, prioritas & subtugas</div></div>
          </button>
          <button class="item-row" style="width:100%;text-align:left;" type="button" id="qaNote">
            <div class="kpi-icon" style="background:var(--amber-soft);color:var(--amber);">${icon('note', 18)}</div>
            <div class="item-body"><div class="item-title">Catatan</div><div class="item-meta">Ringkasan kelas, refleksi, catatan belajar</div></div>
          </button>
          <button class="item-row" style="width:100%;text-align:left;" type="button" id="qaPort">
            <div class="kpi-icon" style="background:var(--violet-soft);color:var(--violet);">${icon('briefcase', 18)}</div>
            <div class="item-body"><div class="item-title">Karya Portofolio</div><div class="item-meta">Simpan tautan poster, makalah, proyek</div></div>
          </button>
          <button class="item-row" style="width:100%;text-align:left;" type="button" id="qaCourse">
            <div class="kpi-icon" style="background:var(--success-soft);color:var(--success);">${icon('book', 18)}</div>
            <div class="item-body"><div class="item-title">Mata Kuliah Baru</div><div class="item-meta">Tambah mata kuliah & jadwal</div></div>
          </button>
        </div>
      `
    });
    document.getElementById('qaTask').onclick = () => openTaskModal();
    document.getElementById('qaNote').onclick = () => openNoteModal();
    document.getElementById('qaPort').onclick = () => openPortfolioModal();
    document.getElementById('qaCourse').onclick = () => openCourseModal();
  }

  function openCourseModal(courseId = null) {
    const c = courseId ? state.courses.find(x => x.id === courseId) : null;
    const colors = ['#3B5BDB', '#1098AD', '#E03131', '#6741D9', '#E8590C', '#0CA678', '#D9480F', '#C2255C'];
    const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    openModal({
      title: c ? 'Detail & Edit Mata Kuliah' : 'Tambah Mata Kuliah',
      bodyHtml: `
        <form id="courseForm" class="form-grid">
          <div class="field full">
            <label>Nama Mata Kuliah</label>
            <input name="name" value="${esc(c?.name || '')}" required placeholder="Nama mata kuliah" />
          </div>
          <div class="field">
            <label>Kode MK</label>
            <input name="code" value="${esc(c?.code || '')}" placeholder="mis. PNF101" />
          </div>
          <div class="field">
            <label>SKS</label>
            <input name="sks" type="number" min="1" max="8" value="${esc(c?.sks || 2)}" />
          </div>
          <div class="field">
            <label>Keterangan Singkat / Tagline (opsional)</label>
            <input name="role" value="${esc(c?.role || '')}" placeholder="mis. MK Wajib" />
          </div>
          <div class="field">
            <label>Dosen Pengampu</label>
            <input name="lecturer" value="${esc(c?.lecturer || '')}" placeholder="Nama dosen" />
          </div>
          <div class="field">
            <label>Hari</label>
            <select name="day">${days.map(d => `<option ${c?.day === d ? 'selected' : ''}>${d}</option>`).join('')}</select>
          </div>
          <div class="field">
            <label>Ruang / Gedung</label>
            <input name="room" value="${esc(c?.room || '')}" placeholder="mis. Gedung D14.201" />
          </div>
          <div class="field">
            <label>Jam Mulai</label>
            <input name="startTime" type="time" value="${esc(c?.startTime || '08:00')}" />
          </div>
          <div class="field">
            <label>Jam Selesai</label>
            <input name="endTime" type="time" value="${esc(c?.endTime || '10:30')}" />
          </div>
          <div class="field">
            <label>Warna Identitas</label>
            <select name="color">
              ${colors.map(col => `<option value="${col}" ${c?.color === col ? 'selected' : ''}>${col}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label>Tautan LMS / Drive / Meet</label>
            <input name="link" type="url" value="${esc(c?.link || '')}" placeholder="https://..." />
          </div>
          <div class="field full">
            <label>Catatan / Konsep Inti MK</label>
            <textarea name="coreConcepts" placeholder="Poin-poin penting mata kuliah ini...">${esc(c?.coreConcepts || '')}</textarea>
          </div>
        </form>
      `,
      footHtml: `
        ${c ? `<button class="btn btn-danger" type="button" id="delCourseBtn" style="margin-right:auto;">Hapus MK</button>` : ''}
        <button class="btn btn-secondary" type="button" id="mcCancel">Batal</button>
        <button class="btn btn-primary" type="submit" form="courseForm">${c ? 'Simpan' : 'Tambah MK'}</button>
      `
    });

    document.getElementById('mcCancel').onclick = closeModal;
    if (c) {
      document.getElementById('delCourseBtn').onclick = () => {
        confirmDialog('Hapus Mata Kuliah?', `Hapus "${c.name}"? Tugas terkait tetap aman dan berpindah ke kategori Umum.`, () => {
          state.courses = state.courses.filter(x => x.id !== c.id);
          state.tasks.forEach(t => { if (t.courseId === c.id) t.courseId = 'umum'; });
          saveState();
          closeModal();
          renderNav();
          renderCurrentView();
          toast('Mata kuliah dihapus', 'danger');
        }, 'Hapus');
      };
    }
    document.getElementById('courseForm').onsubmit = e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const payload = {
        name: fd.get('name').trim(),
        code: fd.get('code').trim(),
        sks: Number(fd.get('sks')) || 2,
        role: fd.get('role').trim(),
        lecturer: fd.get('lecturer').trim(),
        day: fd.get('day'),
        room: fd.get('room').trim(),
        startTime: fd.get('startTime'),
        endTime: fd.get('endTime'),
        color: fd.get('color'),
        link: fd.get('link').trim(),
        coreConcepts: fd.get('coreConcepts').trim()
      };
      if (c) {
        Object.assign(c, payload);
        toast('Mata kuliah diperbarui', 'success');
      } else {
        state.courses.push({ id: uid('mk'), icon: 'book', attendance: Array(16).fill(0), ...payload });
        toast('Mata kuliah baru ditambahkan', 'success');
      }
      saveState();
      closeModal();
      renderNav();
      renderCurrentView();
    };
  }

  function openTaskModal(taskId = null) {
    const t = taskId ? state.tasks.find(x => x.id === taskId) : null;
    const subText = (t?.subtasks || []).map(s => (s.done ? '[x] ' : '') + s.text).join('\n');
    openModal({
      title: t ? 'Edit Tugas / Agenda' : 'Tambah Tugas / Agenda',
      bodyHtml: `
        <form id="taskForm" class="form-grid">
          <div class="field full">
            <label>Judul Tugas / Ujian / Proyek</label>
            <input name="title" value="${esc(t?.title || '')}" required placeholder="mis. Essay Analisis Kebutuhan Belajar" />
          </div>
          <div class="field">
            <label>Mata Kuliah</label>
            <select name="courseId">
              ${state.courses.map(c => `<option value="${c.id}" ${t?.courseId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
              <option value="umum" ${!t || t.courseId === 'umum' ? 'selected' : ''}>Umum / Lintas MK</option>
            </select>
          </div>
          <div class="field">
            <label>Kategori</label>
            <select name="type">
              ${['Tugas Individu', 'Proyek Kelompok', 'Makalah', 'Observasi Lapangan', 'Presentasi', 'Ujian / Wawancara', 'Portofolio'].map(tp => `<option ${t?.type === tp ? 'selected' : ''}>${tp}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label>Status</label>
            <select name="status">
              <option value="todo" ${!t || t.status === 'todo' ? 'selected' : ''}>Belum Mulai</option>
              <option value="doing" ${t?.status === 'doing' ? 'selected' : ''}>Dikerjakan</option>
              <option value="review" ${t?.status === 'review' ? 'selected' : ''}>Revisi / Review</option>
              <option value="done" ${t?.status === 'done' ? 'selected' : ''}>Selesai</option>
            </select>
          </div>
          <div class="field">
            <label>Prioritas</label>
            <select name="priority">
              <option value="high" ${t?.priority === 'high' ? 'selected' : ''}>Tinggi</option>
              <option value="medium" ${!t || t.priority === 'medium' ? 'selected' : ''}>Sedang</option>
              <option value="low" ${t?.priority === 'low' ? 'selected' : ''}>Santai</option>
            </select>
          </div>
          <div class="field">
            <label>Deadline Tanggal</label>
            <input name="dueDate" type="date" value="${esc(t?.dueDate || offsetDate(7))}" required />
          </div>
          <div class="field">
            <label>Jam Deadline</label>
            <input name="dueTime" type="time" value="${esc(t?.dueTime || '23:59')}" required />
          </div>
          <div class="field full">
            <label>Tautan File / Canva / Google Drive (opsional)</label>
            <input name="link" type="url" value="${esc(t?.link || '')}" placeholder="https://..." />
          </div>
          <div class="field full">
            <label>Catatan Singkat</label>
            <textarea name="notes" placeholder="Arahan dosen, rubrik, atau ide kunci...">${esc(t?.notes || '')}</textarea>
          </div>
          <div class="field full">
            <label>Subtugas (1 baris = 1 poin, awali <code>[x] </code> jika sudah selesai)</label>
            <textarea name="subtasks" style="min-height:74px;" placeholder="Baca referensi pendukung&#10;[x] Buat kerangka paragraf">${esc(subText)}</textarea>
          </div>
          <div class="field full">
            <button
                type="button"
                class="btn btn-secondary calendar-reminder-btn"
                id="addGoogleCalendar"
            >
            ${icon('calendar', 18)}
            Tambahkan ke Google Calendar
            </button>
          <small class="calendar-reminder-hint">
            Atur pengingat deadline melalui Google Calendar.
        </small>
        </div>
        </form>
      `,
      footHtml: `
        <button class="btn btn-secondary" type="button" id="mtCancel">Batal</button>
        <button class="btn btn-primary" type="submit" form="taskForm">${t ? 'Simpan' : 'Tambah Tugas'}</button>
      `
    });
    document.getElementById('mtCancel').onclick = closeModal;
    const taskForm = document.getElementById('taskForm');

document.getElementById('addGoogleCalendar').onclick = () => {
  if (!taskForm.reportValidity()) return;

  const fd = new FormData(taskForm);

  const title = fd.get('title').trim();
  const dueDate = fd.get('dueDate');
  const dueTime = fd.get('dueTime') || '23:59';

  if (!title || !dueDate) {
    toast('Isi judul dan tanggal deadline terlebih dahulu', 'danger');
    return;
  }

  const deadline = new Date(`${dueDate}T${dueTime}`);

  if (Number.isNaN(deadline.getTime())) {
    toast('Tanggal deadline tidak valid', 'danger');
    return;
  }

  // Acara dimulai 15 menit sebelum deadline
  // dan berakhir tepat pada deadline.
  const start = new Date(deadline.getTime() - 15 * 60 * 1000);

  const calendarDate = date =>
    date.toISOString().replace(/[-:]|\.\d{3}/g, '');

  const course = getCourse(fd.get('courseId'));

  const details = [
    `Mata Kuliah: ${course.name}`,
    `Kategori: ${fd.get('type')}`,
    `Prioritas: ${priorityInfo(fd.get('priority')).label}`,
    `Catatan: ${fd.get('notes').trim() || '-'}`,
    `Tautan: ${fd.get('link').trim() || '-'}`
  ].join('\n');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Deadline: ${title}`,
    dates: `${calendarDate(start)}/${calendarDate(deadline)}`,
    details: details
  });

  const calendarUrl =
    `https://calendar.google.com/calendar/render?${params.toString()}`;

  window.open(calendarUrl, '_blank', 'noopener,noreferrer');

  toast('Lanjutkan penyimpanan di Google Calendar', 'info');
};
    document.getElementById('taskForm').onsubmit = e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const subtasks = fd.get('subtasks').split('\n').map(l => l.trim()).filter(Boolean).map(line => {
        const done = /^\[x\]\s*/i.test(line);
        return { text: line.replace(/^\[x\]\s*/i, ''), done };
      });
      const payload = {
        title: fd.get('title').trim(),
        courseId: fd.get('courseId'),
        type: fd.get('type'),
        status: fd.get('status'),
        priority: fd.get('priority'),
        dueDate: fd.get('dueDate'),
        dueTime: fd.get('dueTime'),
        link: fd.get('link').trim(),
        notes: fd.get('notes').trim(),
        subtasks
      };
      if (t) {
        Object.assign(t, payload);
        toast('Tugas diperbarui', 'success');
      } else {
        state.tasks.unshift({ id: uid('t'), ...payload });
        toast('Tugas ditambahkan', 'success');
      }
      saveState();
      closeModal();
      renderCurrentView();
    };
  }

  function openNoteModal(noteId = null) {
    const n = noteId ? state.notes.find(x => x.id === noteId) : null;
    openModal({
      title: n ? 'Edit Catatan' : 'Tambah Catatan',
      bodyHtml: `
        <form id="noteForm" class="form-grid">
          <div class="field full">
            <label>Judul Catatan</label>
            <input name="title" value="${esc(n?.title || '')}" required placeholder="mis. Poin Penting Kuliah Pertemuan 1" />
          </div>
          <div class="field">
            <label>Mata Kuliah</label>
            <select name="courseId">
              <option value="umum" ${!n || n.courseId === 'umum' ? 'selected' : ''}>Umum / Lintas MK</option>
              ${state.courses.map(c => `<option value="${c.id}" ${n?.courseId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label>Tag</label>
            <select name="tag">
              ${['Notes for Me', 'Catatan Kelas', 'Rangkuman Ujian', 'Ide Tugas', 'Refleksi'].map(tg => `<option ${n?.tag === tg ? 'selected' : ''}>${tg}</option>`).join('')}
            </select>
          </div>
          <div class="field full">
            <label>Isi Catatan</label>
            <textarea name="content" style="min-height:170px;" required placeholder="Tulis poin inti, kutipan, atau pengingat pribadi...">${esc(n?.content || '')}</textarea>
          </div>
          <div class="field full">
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
              <input type="checkbox" name="pinned" ${n?.pinned ? 'checked' : ''} style="width:auto;" />
              <span>Sematkan catatan ini ke urutan atas & tampilkan di Beranda</span>
            </label>
          </div>
        </form>
      `,
      footHtml: `
        <button class="btn btn-secondary" type="button" id="mnCancel">Batal</button>
        <button class="btn btn-primary" type="submit" form="noteForm">${n ? 'Simpan' : 'Simpan Catatan'}</button>
      `
    });
    document.getElementById('mnCancel').onclick = closeModal;
    document.getElementById('noteForm').onsubmit = e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const payload = {
        title: fd.get('title').trim(),
        courseId: fd.get('courseId'),
        tag: fd.get('tag'),
        content: fd.get('content').trim(),
        pinned: !!fd.get('pinned'),
        updatedAt: offsetDate(0)
      };
      if (n) {
        Object.assign(n, payload);
        toast('Catatan diperbarui', 'success');
      } else {
        state.notes.unshift({ id: uid('n'), ...payload });
        toast('Catatan disimpan', 'success');
      }
      saveState();
      closeModal();
      renderCurrentView();
    };
  }

  function openPortfolioModal(portId = null) {
    const p = portId ? state.portfolio.find(x => x.id === portId) : null;
    const selected = new Set(p?.courses || []);
    openModal({
      title: p ? 'Edit Karya Portofolio' : 'Tambah Karya Portofolio',
      bodyHtml: `
        <form id="portForm" class="form-grid">
          <div class="field full">
            <label>Judul Karya / Proyek</label>
            <input name="title" value="${esc(p?.title || '')}" required placeholder="mis. E-Modul Literasi Warga" />
          </div>
          <div class="field">
            <label>Kategori</label>
            <select name="category">
              ${['Makalah Ilmiah', 'Media Visual', 'Riset Lapangan', 'Proposal Program PNF', 'Video / Skrip Reels', 'Presentasi / Lainnya'].map(k => `<option ${p?.category === k ? 'selected' : ''}>${k}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label>Status</label>
            <select name="status">
              <option ${!p || p.status === 'Proses' ? 'selected' : ''}>Proses</option>
              <option ${p?.status === 'Selesai' ? 'selected' : ''}>Selesai</option>
            </select>
          </div>
          <div class="field full">
            <label>Tautan Karya (Canva / Drive / Google Sites / YouTube)</label>
            <input name="link" type="url" value="${esc(p?.link || '')}" placeholder="https://..." />
          </div>
          <div class="field full">
            <label>Kaitkan ke Mata Kuliah (opsional)</label>
            <div style="display:flex;flex-wrap:wrap;gap:7px;margin-top:4px;">
              ${state.courses.length ? state.courses.map(c => `
                <label style="display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:10px;border:1px solid var(--border);background:var(--bg-subtle);font-size:0.76rem;cursor:pointer;">
                  <input type="checkbox" name="courses" value="${c.id}" ${selected.has(c.id) ? 'checked' : ''} style="width:auto;" />
                  <span>${esc(c.name)}</span>
                </label>
              `).join('') : `<span style="font-size:0.78rem;color:var(--text-muted);">Belum ada mata kuliah tersimpan.</span>`}
            </div>
          </div>
          <div class="field full">
            <label>Ringkasan & Refleksi Singkat</label>
            <textarea name="summary" placeholder="Deskripsi singkat karya atau pembelajaran yang didapat...">${esc(p?.summary || '')}</textarea>
          </div>
        </form>
      `,
      footHtml: `
        <button class="btn btn-secondary" type="button" id="mpCancel">Batal</button>
        <button class="btn btn-primary" type="submit" form="portForm">${p ? 'Simpan' : 'Tambah Karya'}</button>
      `
    });
    document.getElementById('mpCancel').onclick = closeModal;
    document.getElementById('portForm').onsubmit = e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const payload = {
        title: fd.get('title').trim(),
        category: fd.get('category'),
        status: fd.get('status'),
        link: fd.get('link').trim(),
        summary: fd.get('summary').trim(),
        courses: fd.getAll('courses')
      };
      if (p) {
        Object.assign(p, payload);
        toast('Portofolio diperbarui', 'success');
      } else {
        state.portfolio.unshift({ id: uid('p'), ...payload });
        toast('Karya ditambahkan', 'success');
      }
      saveState();
      closeModal();
      renderCurrentView();
    };
  }

  /* ---------- Pomodoro Functions ---------- */
  function updatePomoUI() {
    const digits = document.getElementById('pomoDigits');
    const label = document.getElementById('pomoModeLabel');
    const ring = document.getElementById('pomoProgress');
    const btn = document.getElementById('pomoToggleBtn');
    if (!digits) return;
    const mm = String(Math.floor(pomoLeft / 60)).padStart(2, '0');
    const ss = String(pomoLeft % 60).padStart(2, '0');
    digits.textContent = `${mm}:${ss}`;
    if (label) label.textContent = pomoMode === 'focus' ? 'Fokus' : 'Istirahat';
    if (ring) {
      const circ = 2 * Math.PI * 48;
      ring.setAttribute('stroke-dashoffset', String(circ * (1 - (pomoLeft / pomoDuration))));
      ring.setAttribute('stroke', pomoMode === 'focus' ? 'var(--primary)' : 'var(--success)');
    }
    if (btn) btn.innerHTML = `${icon(pomoRunning ? 'pause' : 'play', 14)} ${pomoRunning ? 'Jeda' : 'Mulai Fokus'}`;
  }

  function togglePomo() {
    if (pomoRunning) {
      clearInterval(pomoTimer);
      pomoRunning = false;
      updatePomoUI();
      return;
    }
    pomoRunning = true;
    pomoTimer = setInterval(() => {
      if (pomoLeft > 0) {
        pomoLeft -= 1;
        updatePomoUI();
      } else {
        clearInterval(pomoTimer);
        pomoRunning = false;
        if (pomoMode === 'focus') {
          state.studyMinutes += 25;
          state.studySessions += 1;
          saveState();
          toast('Sesi fokus 25 menit selesai! Waktunya istirahat.', 'success');
          pomoMode = 'break';
          pomoDuration = 5 * 60;
        } else {
          toast('Istirahat selesai! Siap lanjut sesi berikutnya.', 'info');
          pomoMode = 'focus';
          pomoDuration = 25 * 60;
        }
        pomoLeft = pomoDuration;
        if (currentView === 'dashboard') renderCurrentView();
      }
    }, 1000);
    updatePomoUI();
  }

  /* ---------- Export / Import Helpers ---------- */
  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* ---------- Dynamic Event Binding per View ---------- */
  function bindViewEvents() {
    const root = document.getElementById('viewContainer');

    root.querySelectorAll('[data-goto]').forEach(b => {
      b.onclick = () => navigate(b.dataset.goto);
    });
    root.querySelectorAll('[data-open-course]').forEach(b => {
      b.onclick = () => openCourseModal(b.dataset.openCourse);
    });

    const dashAddTask = document.getElementById('dashAddTaskBtn');
    if (dashAddTask) dashAddTask.onclick = () => openTaskModal();
    const emptyDashAddTask = document.getElementById('emptyDashAddTaskBtn');
    if (emptyDashAddTask) emptyDashAddTask.onclick = () => openTaskModal();

    const addCourseBtn = document.getElementById('addCourseBtn');
    if (addCourseBtn) addCourseBtn.onclick = () => openCourseModal();
    const emptyAddCourseBtn = document.getElementById('emptyAddCourseBtn');
    if (emptyAddCourseBtn) emptyAddCourseBtn.onclick = () => openCourseModal();
    const schedAddCourse = document.getElementById('schedAddCourseBtn');
    if (schedAddCourse) schedAddCourse.onclick = () => openCourseModal();

    // Attendance toggles & reset
    root.querySelectorAll('[data-att]').forEach(btn => {
      btn.onclick = () => {
        const [cid, idxStr] = btn.dataset.att.split(':');
        const c = state.courses.find(x => x.id === cid);
        if (!c) return;
        if (!Array.isArray(c.attendance)) c.attendance = Array(16).fill(0);
        const i = Number(idxStr);
        c.attendance[i] = ((c.attendance[i] || 0) + 1) % 5;
        saveState();
        renderCurrentView();
      };
    });
    const resetAllAtt = document.getElementById('resetAllAttBtn');
    if (resetAllAtt) {
      resetAllAtt.onclick = () => {
        confirmDialog('Reset Semua Presensi?', 'Semua catatan kehadiran P1–P16 pada seluruh mata kuliah akan dikosongkan.', () => {
          state.courses.forEach(c => { c.attendance = Array(16).fill(0); });
          saveState();
          renderCurrentView();
          toast('Semua presensi berhasil direset', 'success');
        }, 'Reset Presensi');
      };
    }

    // Tasks
    const addTaskBtn = document.getElementById('addTaskBtn');
    if (addTaskBtn) addTaskBtn.onclick = () => openTaskModal();
    const emptyAddTaskBtn = document.getElementById('emptyAddTaskBtn');
    if (emptyAddTaskBtn) emptyAddTaskBtn.onclick = () => openTaskModal();

    root.querySelectorAll('[data-task-mode]').forEach(b => {
      b.onclick = () => { taskViewMode = b.dataset.taskMode; renderCurrentView(); };
    });
    root.querySelectorAll('[data-task-status]').forEach(b => {
      b.onclick = () => { taskFilterStatus = b.dataset.taskStatus; renderCurrentView(); };
    });
    const taskCF = document.getElementById('taskCourseFilter');
    if (taskCF) taskCF.onchange = () => { taskFilterCourse = taskCF.value; renderCurrentView(); };

    root.querySelectorAll('[data-toggle-task]').forEach(b => {
      b.onclick = () => {
        const t = state.tasks.find(x => x.id === b.dataset.toggleTask);
        if (!t) return;
        t.status = t.status === 'done' ? 'todo' : 'done';
        saveState();
        renderCurrentView();
        toast(t.status === 'done' ? 'Tugas selesai!' : 'Tugas dibuka kembali', t.status === 'done' ? 'success' : 'info');
      };
    });
    root.querySelectorAll('[data-edit-task]').forEach(b => {
      b.onclick = () => openTaskModal(b.dataset.editTask);
    });
    root.querySelectorAll('[data-del-task]').forEach(b => {
      b.onclick = () => {
        const t = state.tasks.find(x => x.id === b.dataset.delTask);
        if (!t) return;
        confirmDialog('Hapus Tugas?', `Hapus "${t.title}" dari daftar?`, () => {
          state.tasks = state.tasks.filter(x => x.id !== t.id);
          saveState();
          renderCurrentView();
          toast('Tugas dihapus', 'danger');
        }, 'Hapus');
      };
    });
    root.querySelectorAll('[data-move-task]').forEach(sel => {
      sel.onchange = () => {
        const t = state.tasks.find(x => x.id === sel.dataset.moveTask);
        if (!t) return;
        t.status = sel.value;
        saveState();
        renderCurrentView();
        toast('Status tugas diperbarui', 'success');
      };
    });

    // Notes
    const addNoteBtn = document.getElementById('addNoteBtn');
    if (addNoteBtn) addNoteBtn.onclick = () => openNoteModal();
    const emptyAddNoteBtn = document.getElementById('emptyAddNoteBtn');
    if (emptyAddNoteBtn) emptyAddNoteBtn.onclick = () => openNoteModal();
    root.querySelectorAll('[data-note-tag]').forEach(b => {
      b.onclick = () => { noteFilterTag = b.dataset.noteTag; renderCurrentView(); };
    });
    const noteCF = document.getElementById('noteCourseFilter');
    if (noteCF) noteCF.onchange = () => { noteFilterCourse = noteCF.value; renderCurrentView(); };
    root.querySelectorAll('[data-edit-note]').forEach(b => {
      b.onclick = () => openNoteModal(b.dataset.editNote);
    });
    root.querySelectorAll('[data-pin-note]').forEach(b => {
      b.onclick = () => {
        const n = state.notes.find(x => x.id === b.dataset.pinNote);
        if (!n) return;
        n.pinned = !n.pinned;
        saveState();
        renderCurrentView();
        toast(n.pinned ? 'Catatan disematkan ke Beranda' : 'Sematan dilepas', 'info');
      };
    });
    root.querySelectorAll('[data-del-note]').forEach(b => {
      b.onclick = () => {
        const n = state.notes.find(x => x.id === b.dataset.delNote);
        if (!n) return;
        confirmDialog('Hapus Catatan?', `Hapus catatan "${n.title}"?`, () => {
          state.notes = state.notes.filter(x => x.id !== n.id);
          saveState();
          renderCurrentView();
          toast('Catatan dihapus', 'danger');
        }, 'Hapus');
      };
    });

    // Portfolio & Dynamic User Checklist
    const addPortBtn = document.getElementById('addPortfolioBtn');
    if (addPortBtn) addPortBtn.onclick = () => openPortfolioModal();
    root.querySelectorAll('[data-edit-port]').forEach(b => {
      b.onclick = () => openPortfolioModal(b.dataset.editPort);
    });
    root.querySelectorAll('[data-del-port]').forEach(b => {
      b.onclick = () => {
        const p = state.portfolio.find(x => x.id === b.dataset.delPort);
        if (!p) return;
        confirmDialog('Hapus Karya?', `Hapus "${p.title}" dari etalase portofolio?`, () => {
          state.portfolio = state.portfolio.filter(x => x.id !== p.id);
          saveState();
          renderCurrentView();
          toast('Karya dihapus', 'danger');
        }, 'Hapus');
      };
    });

    const addChecklistForm = document.getElementById('addChecklistForm');
    if (addChecklistForm) {
      addChecklistForm.onsubmit = e => {
        e.preventDefault();
        const titleInput = document.getElementById('checklistTitleInput');
        const descInput = document.getElementById('checklistDescInput');
        const title = (titleInput?.value || '').trim();
        const desc = (descInput?.value || '').trim();
        if (!title) return;
        state.workflowItems.push({
          id: uid('chk'),
          title,
          desc,
          done: false
        });
        saveState();
        renderCurrentView();
        toast('Item checklist ditambahkan', 'success');
      };
    }

    root.querySelectorAll('[data-toggle-step]').forEach(b => {
      b.onclick = () => {
        const item = state.workflowItems.find(x => x.id === b.dataset.toggleStep);
        if (!item) return;
        item.done = !item.done;
        saveState();
        renderCurrentView();
      };
    });

    root.querySelectorAll('[data-del-step]').forEach(b => {
      b.onclick = () => {
        const id = b.dataset.delStep;
        state.workflowItems = state.workflowItems.filter(x => x.id !== id);
        saveState();
        renderCurrentView();
        toast('Item checklist dihapus', 'danger');
      };
    });

    const uncheckSteps = document.getElementById('uncheckStepsBtn');
    if (uncheckSteps) {
      uncheckSteps.onclick = () => {
        state.workflowItems.forEach(item => { item.done = false; });
        saveState();
        renderCurrentView();
        toast('Semua centang checklist dilepas');
      };
    }

    const clearAllSteps = document.getElementById('clearAllStepsBtn');
    if (clearAllSteps) {
      clearAllSteps.onclick = () => {
        confirmDialog('Hapus Semua Checklist?', 'Semua item checklist yang Anda buat akan dihapus.', () => {
          state.workflowItems = [];
          saveState();
          renderCurrentView();
          toast('Semua checklist dihapus', 'danger');
        }, 'Hapus Semua');
      };
    }

    // Pomodoro buttons
    const pToggle = document.getElementById('pomoToggleBtn');
    if (pToggle) pToggle.onclick = togglePomo;
    const pReset = document.getElementById('pomoResetBtn');
    if (pReset) {
      pReset.onclick = () => {
        clearInterval(pomoTimer);
        pomoRunning = false;
        pomoLeft = pomoDuration;
        updatePomoUI();
      };
    }
    root.querySelectorAll('[data-pomo-mode]').forEach(b => {
      b.onclick = () => {
        clearInterval(pomoTimer);
        pomoRunning = false;
        pomoMode = b.dataset.pomoMode;
        pomoDuration = pomoMode === 'focus' ? 25 * 60 : 5 * 60;
        pomoLeft = pomoDuration;
        renderCurrentView();
      };
    });

    // Settings
    const pForm = document.getElementById('profileForm');
    if (pForm) {
      pForm.onsubmit = e => {
        e.preventDefault();
        const fd = new FormData(pForm);
        ['name', 'nim', 'offering', 'prodi', 'faculty', 'university', 'semester', 'targetGpa', 'advisor', 'examTitle', 'examDate'].forEach(k => {
          state.profile[k] = (fd.get(k) || '').trim();
        });
        saveState();
        updateProfileChrome();
        toast('Profil mahasiswa disimpan', 'success');
      };
    }
    const expJson = document.getElementById('exportJsonBtn');
    if (expJson) {
      expJson.onclick = () => {
        downloadFile(`pnf-hub-backup-${offsetDate(0)}.json`, JSON.stringify(state, null, 2), 'application/json');
        toast('Backup JSON berhasil diunduh', 'success');
      };
    }
    const impBtn = document.getElementById('importJsonBtn');
    const impInput = document.getElementById('importFileInput');
    if (impBtn && impInput) {
      impBtn.onclick = () => impInput.click();
      impInput.onchange = () => {
        const file = impInput.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result));
            if (!parsed || typeof parsed !== 'object') throw new Error('Format tidak valid');
            state = {
              ...buildDefaultState(),
              ...parsed,
              hasInitialized: true,
              profile: { ...buildDefaultState().profile, ...(parsed.profile || {}) },
              courses: Array.isArray(parsed.courses) ? parsed.courses : [],
              tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
              notes: Array.isArray(parsed.notes) ? parsed.notes : [],
              portfolio: Array.isArray(parsed.portfolio) ? parsed.portfolio : [],
              workflowItems: Array.isArray(parsed.workflowItems) ? parsed.workflowItems : []
            };
            saveState();
            applyTheme();
            renderNav();
            renderCurrentView();
            toast('Data berhasil dipulihkan dari JSON!', 'success');
          } catch (err) {
            toast('File JSON tidak valid / rusak', 'danger');
          }
        };
        reader.readAsText(file);
        impInput.value = '';
      };
    }
    const expCsv = document.getElementById('exportCsvBtn');
    if (expCsv) {
      expCsv.onclick = () => {
        const rows = [['Judul', 'Mata Kuliah', 'Kategori', 'Status', 'Prioritas', 'Deadline', 'Catatan']];
        state.tasks.forEach(t => rows.push([
          t.title, getCourse(t.courseId).name, t.type, statusInfo(t.status).label, priorityInfo(t.priority).label, t.dueDate || '', t.notes || ''
        ]));
        const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
        downloadFile(`pnf-hub-tugas-${offsetDate(0)}.csv`, '\uFEFF' + csv, 'text/csv;charset=utf-8;');
        toast('Daftar tugas diekspor ke CSV', 'success');
      };
    }
    const printBtn = document.getElementById('printBtn');
    if (printBtn) printBtn.onclick = () => window.print();
    const stTheme = document.getElementById('settingsThemeBtn');
    if (stTheme) {
      stTheme.onclick = () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        applyTheme();
        saveState();
        renderCurrentView();
      };
    }
    const resetSem = document.getElementById('resetSemesterBtn');
    if (resetSem) {
      resetSem.onclick = () => {
        confirmDialog(
          'Reset Awal Semester?',
          'Tugas, presensi P1–P16, status centang checklist, dan statistik fokus akan direset ke awal semester.',
          () => {
            clearInterval(pomoTimer);
            pomoRunning = false;
            pomoMode = 'focus';
            pomoDuration = 25 * 60;
            pomoLeft = pomoDuration;
            state.tasks = [];
            state.courses.forEach(c => { c.attendance = Array(16).fill(0); });
            state.workflowItems.forEach(item => { item.done = false; });
            state.studyMinutes = 0;
            state.studySessions = 0;
            saveState();
            renderNav();
            renderCurrentView();
            toast('Berhasil direset ke awal semester!', 'success');
          },
          'Reset Sekarang'
        );
      };
    }
    const wipeAll = document.getElementById('wipeAllBtn');
    if (wipeAll) {
      wipeAll.onclick = () => {
        confirmDialog(
          'Kosongkan Semua Data?',
          'Seluruh mata kuliah, tugas, catatan, portofolio, checklist, presensi, dan statistik fokus akan dikosongkan.',
          () => {
            clearInterval(pomoTimer);
            pomoRunning = false;
            pomoMode = 'focus';
            pomoDuration = 25 * 60;
            pomoLeft = pomoDuration;
            const currentTheme = state.theme;
            state = {
              ...buildDefaultState(),
              theme: currentTheme,
              hasInitialized: true
            };
            saveState();
            applyTheme();
            renderNav();
            renderCurrentView();
            toast('Semua data berhasil dikosongkan', 'danger');
          },
          'Kosongkan Semua'
        );
      };
    }
  }

  /* ---------- Global Init & Events ---------- */
  function init() {
    document.getElementById('brandLogo').innerHTML = icon('logo', 22);
    document.getElementById('mobileMenuBtn').innerHTML = icon('menu', 20);
    document.getElementById('searchIconWrap').innerHTML = icon('search', 16);
    document.getElementById('mobileFab').innerHTML = icon('plus', 24);
    document.getElementById('modalCloseBtn').innerHTML = icon('x', 18);

    applyTheme();
    renderNav();
    renderCurrentView();

    document.getElementById('mobileMenuBtn').onclick = openDrawer;
    document.getElementById('drawerOverlay').onclick = closeDrawer;
    document.getElementById('modalCloseBtn').onclick = closeModal;
    document.getElementById('modalBackdrop').addEventListener('click', e => {
      if (e.target.id === 'modalBackdrop') closeModal();
    });
    document.getElementById('themeToggle').onclick = () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      saveState();
    };
    document.getElementById('quickAddTopBtn').onclick = openQuickAddModal;
    document.getElementById('mobileFab').onclick = openQuickAddModal;
    document.getElementById('sidebarProfileBtn').onclick = () => { navigate('settings'); closeDrawer(); };

    const gSearch = document.getElementById('globalSearch');
    gSearch.addEventListener('input', () => {
      searchQuery = gSearch.value;
      renderCurrentView();
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { closeModal(); closeDrawer(); }
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        gSearch.focus();
      }
    });
  }

  init();
})();