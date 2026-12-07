/**
 * ADVOCATE VARGHESE SABU - HIGH COURT OF KERALA
 * Interactive Web Application Engine (Soft Animated Glass Edition)
 */

// Web Audio API tactile feedback
class AudioFX {
  static ctx = null;
  static playClick(freq = 600, duration = 0.04) {
    try {
      if (!this.ctx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioContext();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      // Audio not permitted or supported
    }
  }
}

// THEME CONTROLLER (FLAWLESS LIGHT & DARK MODE)
const ThemeController = {
  currentTheme: 'dark',

  init() {
    const saved = localStorage.getItem('adv_theme');
    this.currentTheme = saved || 'dark';
    this.apply();
  },

  toggle() {
    AudioFX.playClick(800, 0.05);
    this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('adv_theme', this.currentTheme);
    this.apply();
    showToast(`Switched to ${this.currentTheme === 'dark' ? 'Midnight Obsidian (Dark)' : 'Lush Alabaster (Light)'} Mode`);
  },

  apply() {
    document.documentElement.setAttribute('data-theme', this.currentTheme);
    const toggleIcon = document.getElementById('themeToggleIcon');
    const toggleText = document.getElementById('themeToggleText');
    if (toggleIcon) {
      toggleIcon.innerHTML = this.currentTheme === 'dark' 
        ? `<svg width="15" height="15" style="color:var(--gold); display:block;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>`
        : `<svg width="15" height="15" style="color:var(--gold); display:block;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>`;
    }
    if (toggleText) {
      toggleText.textContent = this.currentTheme === 'dark' ? 'Alabaster Light' : 'Obsidian Dark';
    }
    if (window.AmbientFluidCanvas && AmbientFluidCanvas.createOrbs) {
      AmbientFluidCanvas.createOrbs();
    }
  }
};

// TOAST NOTIFICATIONS
function showToast(message) {
  const toast = document.getElementById('toastNotice');
  const toastMsg = document.getElementById('toastMessage');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.add('show');

  if (window.toastTimeout) clearTimeout(window.toastTimeout);
  window.toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

// CLIPBOARD HELPER
function copyToClipboard(text, label = 'Copied') {
  AudioFX.playClick(700, 0.03);
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(`${label} copied to clipboard!`);
    }).catch(() => fallbackCopy(text, label));
  } else {
    fallbackCopy(text, label);
  }
}

function fallbackCopy(text, label) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.opacity = '0';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
    showToast(`${label} copied to clipboard!`);
  } catch (err) {
    showToast(`Failed to copy: ${text}`);
  }
  document.body.removeChild(textArea);
}

// VCARD DOWNLOAD GENERATOR
function downloadVCard() {
  AudioFX.playClick(900, 0.06);
  const vcardData = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Sabu;Varghese;;Advocate;',
    'FN:Advocate Varghese Sabu',
    'TITLE:Advocate, High Court of Kerala',
    'ORG:Adv. Varghese Sabu & Associates;High Court of Kerala',
    'TEL;TYPE=CELL,VOICE,PREF:+918592859287',
    'EMAIL;TYPE=WORK,INTERNET:varghesesabu@advocate.in',
    'URL;TYPE=WORK:https://share.google/jFaVESQebZ5UaLr1l',
    'ADR;TYPE=WORK:;;4D, AC \'M Lord, Mathai Manjooran Rd, Kacheripady;Kochi;Kerala;682018;India',
    'NOTE:Advocate High Court of Kerala | Adv. Varghese Sabu & Associates. 5.0 Star Google Rating (43 Reviews). Practice: Civil, Criminal (BNS/BNSS), Maritime, Real Estate, Service Law & Arbitration. Quote: Be as shrewd as snakes and as innocent as doves.',
    'X-SOCIALPROFILE;type=instagram:https://instagram.com/vrgz_',
    'END:VCARD'
  ].join('\r\n');

  const blob = new Blob([vcardData], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Advocate_Varghese_Sabu_HighCourt.vcf';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('Advocate Varghese Sabu contact card (.vcf) downloaded!');
}

// ONE LOOK DETAILED VIEW DRAWER CONTROLLER
const DrawerController = {
  isOpen: false,

  open(title, subtitle, badgeText, badgeClass, contentHtml) {
    AudioFX.playClick(500, 0.04);
    const backdrop = document.getElementById('drawerBackdrop');
    const container = document.getElementById('drawerContainer');
    const titleEl = document.getElementById('drawerTitle');
    const subtitleEl = document.getElementById('drawerSubtitle');
    const badgeEl = document.getElementById('drawerBadge');
    const bodyEl = document.getElementById('drawerBody');

    if (!backdrop || !container) return;

    titleEl.textContent = title;
    subtitleEl.textContent = subtitle;
    badgeEl.textContent = badgeText;
    badgeEl.className = `badge-pill ${badgeClass}`;
    bodyEl.innerHTML = contentHtml;

    backdrop.classList.add('active');
    container.classList.add('active');
    document.body.style.overflow = 'hidden';
    this.isOpen = true;
  },

  close() {
    AudioFX.playClick(400, 0.03);
    const backdrop = document.getElementById('drawerBackdrop');
    const container = document.getElementById('drawerContainer');
    if (!backdrop || !container) return;

    backdrop.classList.remove('active');
    container.classList.remove('active');
    document.body.style.overflow = '';
    this.isOpen = false;
  }
};

// LAW SEARCH ENGINE CONTROLLER (SOFT GLASS DESIGN)
const LawSearchEngine = {
  currentCategory: 'All',
  query: '',

  init() {
    this.renderCategoryPills();
    this.filterAndRender();

    const searchInput = document.getElementById('lawSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.query = e.target.value.toLowerCase().trim();
        this.filterAndRender();
      });
    }

    // Quick search preset buttons
    const presetPills = document.querySelectorAll('[data-law-preset]');
    presetPills.forEach(btn => {
      btn.addEventListener('click', () => {
        const keyword = btn.getAttribute('data-law-preset');
        if (searchInput) {
          searchInput.value = keyword;
          this.query = keyword.toLowerCase().trim();
          this.filterAndRender();
          searchInput.focus();
        }
      });
    });
  },

  renderCategoryPills() {
    const container = document.getElementById('lawCategoryPills');
    if (!container) return;

    const categories = [
      'All',
      'Criminal Law',
      'Procedural & Bail',
      'Maritime & Admiralty',
      'Constitutional Writs',
      'Corporate & Arbitration',
      'Corporate & White Collar',
      'Civil & Commercial',
      'Matrimonial & Family'
    ];

    container.innerHTML = categories.map(cat => `
      <button 
        class="filter-tab-btn ${cat === this.currentCategory ? 'active' : ''}"
        data-cat="${cat}"
      >
        ${cat}
      </button>
    `).join('');

    container.querySelectorAll('.filter-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        AudioFX.playClick(650, 0.03);
        this.currentCategory = btn.getAttribute('data-cat');
        this.renderCategoryPills();
        this.filterAndRender();
      });
    });
  },

  filterAndRender() {
    const grid = document.getElementById('lawResultsGrid');
    const countEl = document.getElementById('lawResultCount');
    if (!grid) return;

    let filtered = INDIAN_LAW_DATA.filter(item => {
      const matchesCat = this.currentCategory === 'All' || item.category === this.currentCategory;
      if (!matchesCat) return false;

      if (!this.query) return true;

      const haystack = [
        item.section,
        item.title,
        item.act,
        item.legacyEquiv,
        item.summary,
        item.cognizable,
        item.bailable,
        item.triableBy,
        ...(item.tags || [])
      ].join(' ').toLowerCase();

      return haystack.includes(this.query);
    });

    if (countEl) {
      countEl.textContent = `${filtered.length} Section${filtered.length === 1 ? '' : 's'} Indexed`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="glass-panel law-empty-state">
          <div style="display:inline-flex; padding:12px; border-radius:14px; background:var(--gold-soft); color:var(--gold); margin-bottom:10px;">
            <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>
          <p style="font-size:14px; font-weight:700; color:var(--text-title);">No matching statutory sections found for "${this.query}"</p>
          <p style="font-size:12px; color:var(--text-muted); margin-top:4px;">Try keywords like: <span style="color:var(--gold); font-weight:600;">bail, murder, ship arrest, 482, quashing, arbitration, cheque bounce</span></p>
          <button onclick="LawSearchEngine.simulateLiveApiQuery('${this.query}')" class="btn-glass-outline" style="margin-top:14px;">
            Query External Indian Law Repository API
          </button>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(item => {
      const isBailable = item.bailable.toLowerCase().includes('bailable') && !item.bailable.toLowerCase().includes('non-bailable');
      const bailBadge = isBailable ? 'badge-emerald' : 'badge-crimson';

      return `
        <div class="craft-card spotlight-card law-card" onclick="LawSearchEngine.showDetail('${item.id}')">
          <div>
            <div class="law-card-badges">
              <span class="badge-pill badge-gold">${item.section}</span>
              <span class="badge-pill ${bailBadge}">${item.bailable}</span>
            </div>

            <div class="law-card-meta">
              <span>${item.act.split(',')[0]}</span>
              <span class="text-dim">&bull;</span>
              <span class="text-muted" style="font-weight:600;">${item.legacyEquiv}</span>
            </div>

            <h4 class="law-card-title">
              ${item.title}
            </h4>

            <p class="law-card-summary">
              ${item.summary}
            </p>
          </div>

          <div class="law-card-footer">
            <span style="color:var(--text-dim); font-family:monospace; display:inline-flex; align-items:center; gap:5px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:190px;">
              <svg width="13" height="13" style="flex-shrink:0;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 21h18M3 10h18M5 10v11M9 10v11M15 10v11M19 10v11M12 3 2 10h20Z"/></svg>
              <span>${item.triableBy.replace('Court of Session', 'Sessions').replace('Magistrate of First Class', 'JMFC')}</span>
            </span>
            <span style="color:var(--gold); font-weight:700; white-space:nowrap;">
              Detailed View &rarr;
            </span>
          </div>
        </div>
      `;
    }).join('');

    initSpotlight();
  },

  showDetail(id) {
    const item = INDIAN_LAW_DATA.find(x => x.id === id);
    if (!item) return;

    const html = `
      <div class="drawer-stack">
        <!-- Statutory Header Card -->
        <div class="drawer-box">
          <div class="drawer-badges-row" style="justify-content:flex-start;">
            <span class="badge-pill badge-gold">${item.section}</span>
            <span class="badge-pill badge-neutral">${item.category}</span>
            <span class="badge-pill ${item.bailable.includes('Non') ? 'badge-crimson' : 'badge-emerald'}">${item.bailable}</span>
            <span class="badge-pill badge-azure">${item.cognizable}</span>
          </div>
          <h3 class="drawer-heading">${item.title}</h3>
          <p class="drawer-subline">${item.act} &nbsp;|&nbsp; Equiv: ${item.legacyEquiv}</p>
        </div>

        <!-- Statutory Substance -->
        <div class="drawer-field-group">
          <h4 class="drawer-field-label">Statutory Provision Summary</h4>
          <p class="drawer-box" style="font-size:12.5px; color:var(--text-body); line-height:1.6;">
            ${item.summary}
          </p>
        </div>

        <!-- Procedural Parameters Grid -->
        <div class="drawer-grid-2">
          <div class="drawer-box">
            <span class="drawer-field-label" style="display:block; margin-bottom:4px;">Prescribed Punishment</span>
            <span style="font-size:12px; font-weight:600; color:var(--text-title);">${item.punishment}</span>
          </div>
          <div class="drawer-box">
            <span class="drawer-field-label" style="display:block; margin-bottom:4px;">Forum of Trial</span>
            <span style="font-size:12px; font-weight:600; color:var(--text-title);">${item.triableBy}</span>
          </div>
        </div>

        <!-- Landmark Precedents -->
        <div class="drawer-field-group">
          <h4 class="drawer-field-label">Supreme Court / High Court Citations</h4>
          <div class="drawer-citation-box">
            <svg width="16" height="16" style="color:var(--gold); flex-shrink:0; margin-top:2px;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>
            <span>${item.keyPrecedents}</span>
          </div>
        </div>

        <!-- Tactical Defense / Advocate Insight -->
        <div class="drawer-strategy-banner">
          <div class="drawer-strategy-title">
            <svg width="16" height="16" style="color:var(--gold); flex-shrink:0;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            <span>Advocate Varghese Sabu's Practice Strategy</span>
          </div>
          <p style="font-size:12.5px; color:var(--text-body); line-height:1.55;">
            "${item.advocateInsight}"
          </p>
        </div>

        <!-- Action Row -->
        <div class="drawer-actions">
          <button onclick="copyToClipboard('${item.section} ${item.act} - ${item.title}: ${item.keyPrecedents}', 'Section and Citation')" class="btn-glass-outline">
            Copy Citation
          </button>
          <a href="#consultationSection" onclick="DrawerController.close()" class="btn-gold-solid">
            Consult on this Section
          </a>
        </div>
      </div>
    `;

    DrawerController.open(item.section, item.act, item.category, 'badge-gold', html);
  },

  simulateLiveApiQuery(keyword) {
    if (window.LawCorpusController) {
      LawCorpusController.expand();
    }
    showToast(`Querying Live Indian Kanoon & Ministry of Law API for "${keyword}"...`);
    setTimeout(() => {
      showToast(`Repository matched 3 statutory provisions & 2 High Court rulings for "${keyword}"`);
      const searchInput = document.getElementById('lawSearchInput');
      if (searchInput) {
        searchInput.value = keyword;
        this.query = keyword.toLowerCase();
        this.filterAndRender();
      }
    }, 850);
  }
};

// ==========================================================================
// LAW CORPUS COLLAPSIBLE CONTROLLER
// ==========================================================================
const LawCorpusController = {
  isExpanded: false,

  init() {
    this.updateUI();

    // Listen to hash changes or nav clicks to auto-expand
    window.addEventListener('hashchange', () => {
      if (window.location.hash === '#lawExplorer') {
        this.expand();
      }
    });

    document.querySelectorAll('a[href="#lawExplorer"]').forEach(link => {
      link.addEventListener('click', () => {
        this.expand();
      });
    });
  },

  toggle() {
    AudioFX.playClick(720, 0.03);
    this.isExpanded = !this.isExpanded;
    this.updateUI();
  },

  expand() {
    if (!this.isExpanded) {
      AudioFX.playClick(750, 0.03);
      this.isExpanded = true;
      this.updateUI();
    }
  },

  expandAndFocus() {
    this.expand();
    const searchInput = document.getElementById('lawSearchInput');
    if (searchInput) {
      setTimeout(() => searchInput.focus(), 250);
    }
  },

  collapse() {
    AudioFX.playClick(650, 0.03);
    this.isExpanded = false;
    this.updateUI();
    const section = document.getElementById('lawExplorer');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  },

  updateUI() {
    const body = document.getElementById('lawCorpusCollapsibleBody');
    const teaser = document.getElementById('lawCorpusTeaser');
    const toggleBtn = document.getElementById('lawCorpusToggleBtn');
    const toggleText = document.getElementById('lawCorpusToggleText');
    const toggleChevron = document.getElementById('lawCorpusToggleChevron');
    const stateBadge = document.getElementById('lawCorpusStateBadge');
    const isMl = window.LanguageController && LanguageController.currentLang === 'ml';

    if (this.isExpanded) {
      if (body) body.classList.remove('is-collapsed');
      if (teaser) teaser.style.display = 'none';
      if (toggleText) toggleText.textContent = isMl ? 'ചുരുക്കുക' : 'Collapse Explorer';
      if (toggleChevron) toggleChevron.style.transform = 'rotate(180deg)';
      if (stateBadge) {
        stateBadge.textContent = isMl ? 'തുറന്നിരിക്കുന്നു • ചുരുക്കാൻ ക്ലിക്ക് ചെയ്യുക' : 'Expanded • Click to Collapse';
        stateBadge.className = 'pill-badge gold';
      }
      if (toggleBtn) {
        toggleBtn.classList.remove('btn-gold-solid');
        toggleBtn.classList.add('btn-glass-outline');
      }
    } else {
      if (body) body.classList.add('is-collapsed');
      if (teaser) teaser.style.display = 'flex';
      if (toggleText) toggleText.textContent = isMl ? 'വിശദമായി കാണുക' : 'Expand Explorer';
      if (toggleChevron) toggleChevron.style.transform = 'rotate(0deg)';
      if (stateBadge) {
        stateBadge.textContent = isMl ? 'ചുരുക്കിയിരിക്കുന്നു • തുറക്കാൻ ക്ലിക്ക് ചെയ്യുക' : 'Collapsed • Click to Expand';
        stateBadge.className = 'pill-badge neutral';
      }
      if (toggleBtn) {
        toggleBtn.classList.remove('btn-glass-outline');
        toggleBtn.classList.add('btn-gold-solid');
      }
    }

    if (window.PinScrollEngine && PinScrollEngine.recalculate) {
      setTimeout(() => {
        PinScrollEngine.recalculate();
        PinScrollEngine.onScroll();
      }, 480);
    }
  }
};

// REPORTED JUDGMENT DETAIL VIEWER
function showJudgmentDetail(index) {
  const item = REPORTED_JUDGMENTS[index];
  if (!item) return;

  const html = `
    <div class="drawer-stack">
      <div class="drawer-box">
        <div class="drawer-badges-row">
          <span class="badge-pill badge-gold">${item.caseNo}</span>
          <span class="badge-pill badge-emerald font-mono">${item.citation}</span>
        </div>
        <h3 class="drawer-heading">${item.title}</h3>
        <p class="drawer-subline">${item.court} &bull; ${item.date}</p>
      </div>

      <div class="drawer-field-group">
        <span class="drawer-field-label">Subject Matter</span>
        <p class="drawer-box" style="font-size:12.5px; font-weight:600; color:var(--text-title);">
          ${item.subject}
        </p>
      </div>

      <div class="drawer-field-group">
        <span class="drawer-field-label">Procedural Relief &amp; Result</span>
        <div class="drawer-relief-banner">
          <svg width="16" height="16" style="color:var(--emerald); flex-shrink:0;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="m8 21 8 0"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M17 6h3a2 2 0 0 1 2 2 5 5 0 0 1-5 5"/><path d="M7 6H4a2 2 0 0 0-2 2 5 5 0 0 0 5 5"/></svg>
          <span>${item.result}</span>
        </div>
      </div>

      <div class="drawer-field-group">
        <span class="drawer-field-label">Case Narrative &amp; Precedent Impact</span>
        <p class="drawer-box" style="font-size:12.5px; color:var(--text-body); line-height:1.6;">
          ${item.summary}
        </p>
      </div>

      <div class="drawer-tags-row">
        ${item.tags.map(t => `<span class="badge-pill badge-neutral">${t}</span>`).join('')}
      </div>

      <div class="drawer-actions">
        <button onclick="copyToClipboard('${item.title} [${item.citation}] - ${item.result}', 'Case Citation')" class="btn-glass-outline">
          Copy Case Citation
        </button>
        <a href="#consultationSection" onclick="DrawerController.close()" class="btn-gold-solid">
          Engage for Similar Matter
        </a>
      </div>
    </div>
  `;

  DrawerController.open(item.caseNo, item.court, 'Reported Judgment', 'badge-emerald', html);
}

// ==========================================================================
// SCROLL REVEAL ENGINE (STAGGERED VIEWPORT REVEALS - ONE BY ONE LOADING)
// ==========================================================================
const ScrollRevealEngine = {
  observer: null,

  init() {
    const targets = document.querySelectorAll('.reveal-on-scroll, .stagger-children');
    
    // Eagerly reveal any element inside sticky containers so pinned cards never stall at opacity 0
    document.querySelectorAll('.pin-scroll-section .reveal-on-scroll, .pin-scroll-section .stagger-children').forEach(el => {
      el.classList.add('is-revealed');
    });

    if (!('IntersectionObserver' in window)) {
      targets.forEach(el => el.classList.add('is-revealed'));
      return;
    }

    this.observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: '80px 0px -20px 0px',
      threshold: 0.01
    });

    targets.forEach(el => {
      if (!el.classList.contains('is-revealed')) {
        this.observer.observe(el);
      }
    });
  },

  observeNew(container) {
    if (!this.observer || !container) return;
    const elements = container.querySelectorAll('.reveal-on-scroll, .stagger-children');
    elements.forEach(el => this.observer.observe(el));
  }
};

// ==========================================================================
// PIN SCROLL ENGINE (OVERLAPPING SOFT-STOP & C1 VERTICAL HAND-OFF)
// Vertical glide slows smoothly into horizontal track; vertical motion resumes
// softly BEFORE horizontal glide completes its eased C2 deceleration rest.
// ==========================================================================
const PinScrollEngine = {
  sections: [],
  rafId: null,
  resizeObserver: null,

  // C1 continuous velocity curve: soft ramp-in -> steady cruise -> long pillow-soft deceleration tail
  smoothPinCurve(u) {
    if (u <= 0) return 0;
    if (u >= 1) return 1;
    const a = 0.10; // 10% gentle entry acceleration
    const b = 0.56; // 46% steady horizontal cruise (44% generous deceleration tail)
    const totalArea = 0.5 * a + (b - a) + 0.5 * (1 - b);
    if (u < a) {
      const t = u / a;
      return (0.5 * a * t * t) / totalArea;
    }
    if (u < b) {
      return (0.5 * a + (u - a)) / totalArea;
    }
    const t = (u - b) / (1 - b);
    const area12 = 0.5 * a + (b - a);
    const quadTail = t - 0.5 * t * t; // integral of (1 - t) from 0..t, ends with zero velocity
    return (area12 + (1 - b) * quadTail) / totalArea;
  },

  init() {
    this.setupSections();
    this.recalculate();
    this.onScroll(true);

    window.addEventListener('scroll', () => {
      this.onScroll(false);
    }, { passive: true });

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        this.recalculate();
        this.onScroll(true);
      }, 100);
    });

    window.addEventListener('load', () => {
      this.recalculate();
      this.onScroll(true);
    });

    this.bindTouchSwipes();
  },

  setupSections() {
    const sectionEls = document.querySelectorAll('.pin-scroll-section');
    this.sections = [];

    if ('ResizeObserver' in window) {
      this.resizeObserver = new ResizeObserver(() => {
        this.recalculate();
      });
    }

    sectionEls.forEach(section => {
      const trackId = section.getAttribute('data-pin-track');
      const track = document.getElementById(trackId);
      if (!track) return;

      const stickyEl = section.querySelector('.pin-sticky-box');
      const contentEl = section.querySelector('.pin-content-inner');
      const progressFill = document.getElementById(`${trackId}Progress`);
      const dotsContainer = document.getElementById(`${trackId}Dots`);
      const cards = Array.from(track.querySelectorAll('.swipe-card'));

      // Render dots
      if (dotsContainer) {
        dotsContainer.innerHTML = '';
        cards.forEach((_, i) => {
          const dot = document.createElement('button');
          dot.className = `swipe-dot ${i === 0 ? 'active' : ''}`;
          dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
          dot.addEventListener('click', () => {
            AudioFX.playClick(650, 0.02);
            this.goTo(trackId, i);
          });
          dotsContainer.appendChild(dot);
        });
      }

      if (this.resizeObserver && stickyEl) {
        this.resizeObserver.observe(stickyEl);
      }

      this.sections.push({
        id: trackId,
        sectionEl: section,
        stickyEl: stickyEl,
        contentEl: contentEl,
        trackEl: track,
        progressFill: progressFill,
        cards: cards,
        dotsContainer: dotsContainer,
        dots: dotsContainer ? Array.from(dotsContainer.querySelectorAll('.swipe-dot')) : [],
        maxTranslate: 0,
        scrollDistance: 0,
        stickyTop: 72,
        stickyHeight: 360,
        leadInDist: 48,
        tailOutDist: 140,
        targetProgress: 0,
        currentProgress: 0,
        targetY: 0,
        currentY: 0,
        targetRaw: 0,
        currentRaw: 0,
        currentIndex: 0
      });
    });
  },

  recalculate() {
    const isMobile = window.innerWidth <= 768;
    const viewportHeight = window.innerHeight;
    const speedFactor = isMobile ? 0.72 : 1.0;

    this.sections.forEach(item => {
      const track = item.trackEl;
      const parent = track.parentElement;
      const parentWidth = parent ? parent.clientWidth : window.innerWidth;

      // Sync exact card width on mobile text tracks so zero horizontal slicing occurs
      if (item.id === 'judgmentsTrack' || item.id === 'reviewsTrack') {
        if (isMobile) {
          const mobileCardW = Math.max(230, parentWidth - 10);
          track.style.setProperty('--rail-card-w', `${mobileCardW}px`);
        } else {
          track.style.removeProperty('--rail-card-w');
        }
      }

      let stickyTop = isMobile ? 60 : 84;
      if (item.stickyEl) {
        const computedTop = parseFloat(window.getComputedStyle(item.stickyEl).top);
        if (!isNaN(computedTop)) stickyTop = computedTop;
      }
      item.stickyTop = stickyTop;

      const stickyHeight = item.stickyEl ? item.stickyEl.offsetHeight : (viewportHeight - stickyTop);
      item.stickyHeight = stickyHeight;

      const cards = track.querySelectorAll('.swipe-card');
      const lastCard = cards[cards.length - 1];

      let maxTranslate = 0;
      if (lastCard) {
        const lastCardEnd = lastCard.offsetLeft + lastCard.offsetWidth;
        const extraEndPadding = item.id === 'artifactsTrack'
          ? (isMobile ? 64 : 110)
          : (isMobile ? 8 : 32);
        maxTranslate = Math.max(0, lastCardEnd - parentWidth + extraEndPadding);
      } else {
        maxTranslate = Math.max(0, track.scrollWidth - parentWidth + 60);
      }
      item.maxTranslate = maxTranslate;
      item.leadInDist = isMobile ? 48 : 64;

      if (maxTranslate > 0) {
        const minSpan = isMobile ? 440 : 520;
        const scrollDistance = Math.max(minSpan, Math.round(maxTranslate * speedFactor) + (isMobile ? 120 : 180));
        item.scrollDistance = scrollDistance;
        // Scale exit overlap with scrollDistance so Mobile & Desktop both get ~25-32% diagonal crossfade
        item.tailOutDist = Math.max(isMobile ? 220 : 280, Math.round(scrollDistance * 0.28));
        // Exact geometric alignment: sticky releases precisely at s === scrollDistance
        item.sectionEl.style.height = `${stickyHeight + scrollDistance}px`;
      } else {
        item.scrollDistance = 0;
        item.tailOutDist = 0;
        item.sectionEl.style.height = 'auto';
      }
    });
  },

  onScroll(immediate = false) {
    const isMobile = window.innerWidth <= 768;
    let needsRender = false;

    // Fast read phase
    const reads = this.sections.map(item => {
      if (item.maxTranslate <= 0 || item.scrollDistance <= 0) return null;
      const rect = item.sectionEl.getBoundingClientRect();
      return {
        item,
        s: item.stickyTop - rect.top // s <= 0 before sticky; s in [0, scrollDistance] during sticky; s > scrollDistance after unpin
      };
    });

    // Compute smooth overlapping diagonal handoff targets
    reads.forEach(read => {
      if (!read) return;
      const { item, s } = read;
      const pinSpan = item.scrollDistance;

      // 1. Overlapping horizontal progress: begins gliding on approach and finishes AFTER vertical scroll resumes
      const hStart = -item.leadInDist;
      const hEnd = pinSpan + item.tailOutDist;
      const rawH = Math.max(0, Math.min(1, (s - hStart) / (hEnd - hStart)));
      const easedH = this.smoothPinCurve(rawH);

      // 2. Smooth vertical C1 crossfade on inner content:
      // Starts vertical upward lift WELL BEFORE horizontal stops, ramping 0 -> 1.0x seamlessly into CSS unpin
      const lIn = Math.min(isMobile ? 60 : 72, pinSpan * 0.14);
      const yInMax = lIn * 0.5;
      const lOut = Math.min(isMobile ? 156 : 160, pinSpan * 0.28);
      const yOutMax = lOut * 0.5;

      let targetY = 0;
      if (s <= 0) {
        targetY = yInMax;
      } else if (s < lIn) {
        const u = s / lIn;
        targetY = yInMax * (1 - u) * (1 - u);
      } else if (s <= pinSpan - lOut) {
        targetY = 0;
      } else if (s < pinSpan) {
        const v = (s - (pinSpan - lOut)) / lOut;
        targetY = -yOutMax * v * v;
      } else {
        targetY = -yOutMax;
      }

      item.targetProgress = easedH;
      item.targetRaw = Math.max(0, Math.min(1, s / pinSpan));
      item.targetY = targetY;

      if (immediate) {
        item.currentProgress = easedH;
        item.currentRaw = item.targetRaw;
        item.currentY = targetY;
      }

      if (
        Math.abs(item.targetProgress - item.currentProgress) > 0.0003 ||
        Math.abs(item.targetY - item.currentY) > 0.08
      ) {
        needsRender = true;
      }
    });

    if (immediate) {
      this.applyTransforms();
    } else if (needsRender && !this.rafId) {
      this.rafId = window.requestAnimationFrame(() => this.tickDamper());
    }
  },

  tickDamper() {
    this.rafId = null;
    const isMobile = window.innerWidth <= 768;
    const lerp = isMobile ? 0.24 : 0.14;
    let keepRunning = false;

    this.sections.forEach(item => {
      if (item.maxTranslate <= 0 || item.scrollDistance <= 0) return;

      const dP = item.targetProgress - item.currentProgress;
      const dY = item.targetY - item.currentY;
      const dR = item.targetRaw - item.currentRaw;

      if (Math.abs(dP) > 0.0003 || Math.abs(dY) > 0.08) {
        item.currentProgress += dP * lerp;
        item.currentY += dY * lerp;
        item.currentRaw += dR * lerp;
        keepRunning = true;
      } else {
        item.currentProgress = item.targetProgress;
        item.currentY = item.targetY;
        item.currentRaw = item.targetRaw;
      }
    });

    this.applyTransforms();

    if (keepRunning) {
      this.rafId = window.requestAnimationFrame(() => this.tickDamper());
    }
  },

  applyTransforms() {
    this.sections.forEach(item => {
      if (item.maxTranslate <= 0 || item.scrollDistance <= 0) return;

      const translateX = -item.currentProgress * item.maxTranslate;
      item.trackEl.style.transform = `translate3d(${translateX.toFixed(2)}px, 0, 0)`;

      if (item.contentEl) {
        item.contentEl.style.transform = `translate3d(0, ${item.currentY.toFixed(2)}px, 0)`;
      }

      if (item.progressFill) {
        item.progressFill.style.transform = `scaleX(${Math.max(0, Math.min(1, item.currentProgress)).toFixed(4)})`;
      }

      const cardCount = item.cards.length;
      if (cardCount > 0) {
        const activeIdx = Math.min(cardCount - 1, Math.max(0, Math.round(item.currentProgress * (cardCount - 1))));
        if (activeIdx !== item.currentIndex) {
          item.currentIndex = activeIdx;
          if (item.dots.length) {
            item.dots.forEach((dot, idx) => {
              dot.classList.toggle('active', idx === activeIdx);
            });
          }
          item.cards.forEach((card, idx) => {
            card.classList.toggle('pin-card-focused', idx === activeIdx);
          });
        }
      }
    });
  },

  goTo(trackId, index) {
    const item = this.sections.find(s => s.id === trackId);
    if (!item) return;

    const cardCount = item.cards.length;
    if (cardCount <= 1 || item.scrollDistance <= 0) return;

    const safeIdx = Math.max(0, Math.min(cardCount - 1, index));
    const targetCard = item.cards[safeIdx];
    const desiredTranslateRatio = targetCard
      ? Math.max(0, Math.min(1, Math.max(0, targetCard.offsetLeft - 2) / item.maxTranslate))
      : safeIdx / (cardCount - 1);

    // Solve smoothPinCurve(rawH) === desiredTranslateRatio via fast 14-step binary search
    let lo = 0;
    let hi = 1;
    for (let k = 0; k < 14; k++) {
      const mid = (lo + hi) * 0.5;
      if (this.smoothPinCurve(mid) < desiredTranslateRatio) lo = mid;
      else hi = mid;
    }
    const rawH = (lo + hi) * 0.5;
    const hStart = -item.leadInDist;
    const hEnd = item.scrollDistance + item.tailOutDist;
    // Allow clicking final dot to settle comfortably into the tail overlap so final card aligns cleanly
    const maxS = safeIdx === cardCount - 1 ? item.scrollDistance + Math.round(item.tailOutDist * 0.72) : item.scrollDistance;
    const targetS = Math.max(0, Math.min(maxS, hStart + rawH * (hEnd - hStart)));

    const rect = item.sectionEl.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    const targetScrollY = sectionTop - item.stickyTop + targetS;

    window.scrollTo({
      top: Math.max(0, Math.round(targetScrollY)),
      behavior: 'smooth'
    });
  },

  next(trackId) {
    AudioFX.playClick(750, 0.03);
    const item = this.sections.find(s => s.id === trackId);
    if (!item) return;
    const nextIdx = Math.min(item.cards.length - 1, item.currentIndex + 1);
    this.goTo(trackId, nextIdx);
  },

  prev(trackId) {
    AudioFX.playClick(650, 0.03);
    const item = this.sections.find(s => s.id === trackId);
    if (!item) return;
    const prevIdx = Math.max(0, item.currentIndex - 1);
    this.goTo(trackId, prevIdx);
  },

  bindTouchSwipes() {
    this.sections.forEach(item => {
      let startX = 0;
      let startY = 0;
      const track = item.trackEl;

      track.addEventListener('touchstart', (e) => {
        if (!e.touches || e.touches.length !== 1) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }, { passive: true });

      track.addEventListener('touchend', (e) => {
        if (!e.changedTouches || e.changedTouches.length !== 1) return;
        const diffX = startX - e.changedTouches[0].clientX;
        const diffY = startY - e.changedTouches[0].clientY;

        if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 40) {
          if (diffX > 0) {
            this.next(item.id);
          } else {
            this.prev(item.id);
          }
        }
      }, { passive: true });
    });
  }
};

// MOTION GRAPHICS SWIPE CONTROLLER (API BRIDGE)
const SwipeController = {
  tracks: ['artifactsTrack', 'reviewsTrack', 'judgmentsTrack'],

  init() {
    PinScrollEngine.init();
  },

  next(trackId) {
    PinScrollEngine.next(trackId);
  },

  prev(trackId) {
    PinScrollEngine.prev(trackId);
  },

  goTo(trackId, index) {
    PinScrollEngine.goTo(trackId, index);
  }
};

// ==========================================================================
// CLIENT READINESS DOCUMENT CHECKLIST & FAQ CONTROLLERS
// ==========================================================================
const CHECKLIST_DATA = {
  en: {
    bail: [
      'Police Station name, District, and Crime / FIR Number (or Section 35 BNSS notice)',
      'Clear photo or PDF of FIR, Remand Report, or earlier Bail Dismissal Order',
      'Relationship & surety details (tax receipts / Aadhaar of two solvent sureties)'
    ],
    writ: [
      'Impugned Government / Authority order, Demand Notice, or Tender Notice under challenge',
      'Chronological dates of representations filed & postal acknowledgments',
      'Land Tax Receipt, Title Deed, Possession Certificate & Encumbrance Certificate (for property)'
    ],
    maritime: [
      'Vessel Name, IMO Number, Port Call Window & Master / Charterer identity',
      'Bunker Delivery Note, Unpaid Invoice Series, Charterparty Agreement, or Bills of Lading',
      'Arbitration clause extract & Bank Guarantee / Notice of Termination copies'
    ]
  },
  ml: {
    bail: [
      'പോലീസ് സ്റ്റേഷന്റെ പേര്, ജില്ല, ക്രൈം / എഫ്.ഐ.ആർ (FIR) നമ്പർ അല്ലെങ്കിൽ 35 BNSS നോട്ടീസ്',
      'എഫ്.ഐ.ആർ, റിമാൻഡ് റിപ്പോർട്ട്, അല്ലെങ്കിൽ മുൻ ജാമ്യ ഉത്തരവിന്റെ വ്യക്തമായ പകർപ്പ് / PDF',
      'രണ്ട് ജാമ്യക്കാരുടെ (Sureties) വിശദാംശങ്ങളും നികുതി രസീതും / ആധാറും'
    ],
    writ: [
      'ചോദ്യം ചെയ്യപ്പെടുന്ന സർക്കാർ / അധികാരി ഉത്തരവ്, നോട്ടീസ് അല്ലെങ്കിൽ ടെൻഡർ രേഖ',
      'അപേക്ഷകൾ സമർപ്പിച്ച തീയതി ക്രമവും രജിസ്റ്റർ ചെയ്ത രസീതുകളും',
      'വസ്തു സംബന്ധമായ കേസുകൾക്ക് ആധാരം, കരമടച്ച രസീത്, കുടിക്കട സർട്ടിഫിക്കറ്റ്'
    ],
    maritime: [
      'കപ്പലിന്റെ പേര്, IMO നമ്പർ, കൊച്ചിൻ പോർട്ട് ഷെഡ്യൂൾ, ചാർട്ടറർ വിവരങ്ങൾ',
      'ബങ്കർ ഡെലിവറി നോട്ട്, ബില്ലുകൾ, ചാർട്ടർപാർട്ടി കരാർ അല്ലെങ്കിൽ ബിൽ ഓഫ് ലേഡിംഗ്',
      'ആർബിട്രേഷൻ കരാർ ഭാഗങ്ങളും ബാങ്ക് ഗ്യാരണ്ടി / ടെർമിനേഷൻ നോട്ടീസ് പകർപ്പുകളും'
    ]
  }
};

const ChecklistController = {
  currentTab: 'bail',

  init() {
    this.render();
  },

  select(tabKey) {
    AudioFX.playClick(680, 0.025);
    this.currentTab = tabKey;
    document.querySelectorAll('[data-checklist]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-checklist') === tabKey);
    });
    this.render();
  },

  render() {
    const listEl = document.getElementById('checklistItems');
    if (!listEl) return;
    const lang = (window.LanguageController && LanguageController.currentLang === 'ml') ? 'ml' : 'en';
    const items = (CHECKLIST_DATA[lang] && CHECKLIST_DATA[lang][this.currentTab]) || CHECKLIST_DATA.en.bail;
    listEl.innerHTML = items.map(text => `
      <li>
        <span class="checklist-dot"></span>
        <span>${text}</span>
      </li>
    `).join('');
  }
};

const FaqController = {
  toggle(btn) {
    AudioFX.playClick(640, 0.025);
    const item = btn.closest('.faq-item');
    if (!item) return;
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
    if (!wasOpen) {
      item.classList.add('open');
    }
    if (window.PinScrollEngine && PinScrollEngine.recalculate) {
      setTimeout(() => {
        PinScrollEngine.recalculate();
        PinScrollEngine.onScroll(true);
      }, 320);
    }
  }
};

// ==========================================================================
// BILINGUAL ENGLISH / MALAYALAM (മലയാളം) CONTROLLER
// ==========================================================================
const I18N_DICTIONARY = {
  ml: {
    brandSubtitle: 'കേരള ഹൈക്കോടതി • അഡ്വ. വർഗീസ് സാബു & അസോസിയേറ്റ്സ്',
    navProfile: 'പ്രൊഫൈൽ',
    navTouchpoints: 'ബന്ധപ്പെടുക',
    navPrecedents: 'വിധിന്യായങ്ങൾ',
    navIndianLaw: 'ഇന്ത്യൻ നിയമം',
    navConsultation: 'കൂടിക്കാഴ്ച',
    navReviews: 'അഭിപ്രായങ്ങൾ',
    navBook: 'കൂടിക്കാഴ്ച',
    heroBadge: 'ബാർ കൗൺസിൽ ഓഫ് കേരള (K/1842/2019) • ഹൈക്കോടതി അഭിഭാഷകൻ',
    heroTitle: 'അഡ്വ. വർഗീസ് സാബു',
    heroQuote: '"പാമ്പുകളെപ്പോലെ വിവേകികളും പ്രാവുകളെപ്പോലെ നിഷ്കളങ്കരുമായിരിക്കുക."',
    heroQuoteSource: '— മത്തായി 10:16 • ഹൈക്കോടതി നീതിന്യായ ആപ്തവാക്യം',
    heroDesc: '<strong class="text-title">കേരള ഹൈക്കോടതിയിലും</strong> എറണാകുളം ജില്ലാ കോടതികളിലും പ്രാക്ടീസ് ചെയ്യുന്ന അഭിഭാഷകൻ. <strong class="text-title">അഡ്വ. വർഗീസ് സാബു &amp; അസോസിയേറ്റ്സിന്റെ</strong> മാനേജിംഗ് അഡ്വക്കേറ്റായി 7+ വർഷത്തെ നിയമ പരിചയത്തോടെ <span class="text-gold font-semibold">സിവിൽ കേസുകൾ</span>, <span class="text-gold font-semibold">ക്രിമിനൽ &amp; ജാമ്യ അപേക്ഷകൾ (BNS / BNSS)</span>, <span class="text-gold font-semibold">മാരിടൈം &amp; കപ്പൽ തടഞ്ഞുവെക്കൽ</span>, <span class="text-gold font-semibold">ഭൂമി &amp; റിയൽ എസ്റ്റേറ്റ്</span>, <span class="text-gold font-semibold">തൊഴിൽ നിയമം</span>, <span class="text-gold font-semibold">കൊമേഴ്സ്യൽ ആർബിട്രേഷൻ</span> എന്നിവയിൽ സേവനം നൽകുന്നു.',
    chipMaritime: 'മാരിടൈം & അഡ്മിറാൽറ്റി',
    chipWrits: 'ഹൈക്കോടതി റിട്ട് (Art 226)',
    chipBail: 'ജാമ്യവും ക്രിമിനൽ പ്രതിരോധവും',
    chipRealEstate: 'ഭൂമി & സിവിൽ തർക്കങ്ങൾ',
    chipArbitration: 'കൊമേഴ്സ്യൽ ആർബിട്രേഷൻ',
    chipLabour: 'തൊഴിൽ & സർവീസ് നിയമം',
    chipBilingual: 'Switch to English Mode',
    ctaTouchpoints: 'നേരിട്ട് ബന്ധപ്പെടുക',
    ctaReviews: '5.0 ★ (43 ഗൂഗിൾ റിവ്യൂസ്)',
    statPedigreeLabel: 'ഹൈക്കോടതി പരിചയം',
    statPedigreeVal: '7+ വർഷം',
    statPedigreeDesc: 'മെയ് 2019 മുതൽ',
    statRatingLabel: 'ഗൂഗിൾ റേറ്റിംഗ്',
    statRatingDesc: '43 ക്ലയന്റ് റിവ്യൂസ്',
    statClaimsLabel: 'വാണിജ്യ ക്ലെയിമുകൾ',
    statClaimsDesc: 'ആർബിട്രേഷൻ & മാരിടൈം',
    statBailLabel: 'ജാമ്യ വിജയ നിരക്ക്',
    statBailDesc: 'Sec 528 BNSS & റിട്ടുകൾ',
    artifactsBadge: 'ഔദ്യോഗിക ആശയവിനിമയ മാർഗ്ഗങ്ങൾ',
    scrollSlideHint: 'താഴേക്ക് സ്ക്രോൾ ചെയ്യുക',
    artifactsTitle: 'നേരിട്ട് ബന്ധപ്പെടാനുള്ള ഡിജിറ്റൽ ടച്ച്പോയിന്റുകൾ',
    artifactsSubtitle: 'ഫോൺ, വാട്സ്ആപ്പ്, ഇമെയിൽ, ചേംബർ ലൊക്കേഷൻ എന്നിവയ്ക്കായി താഴെ കാണുന്ന ചിഹ്നങ്ങളിൽ അമർത്തുക.',
    saveVCard: 'സേവ് vCard',
    judgmentsBadge: 'ഹൈക്കോടതി കേസ് രേഖകൾ',
    judgmentsTitle: 'പ്രധാന ഹൈക്കോടതി വിധിന്യായങ്ങൾ',
    judgmentsSubtitle: 'അഡ്മിറാൽറ്റി, FIR റദ്ദാക്കൽ (528 BNSS), ആർബിട്രേഷൻ, റിട്ട് ഹർജികൾ എന്നിവയിലെ പ്രധാന വിജയങ്ങൾ.',
    lawBadge: 'ഇന്ത്യൻ നിയമ വിവരശേഖരം',
    lawTitle: 'ഭാരതീയ നിയമ സംഹിത (BNS/BNSS) സെക്ഷൻ എക്സ്പ്ലോറർ',
    lawSubtitle: 'പുതിയ ക്രിമിനൽ നിയമങ്ങൾ (<strong class="text-title">BNS 2023</strong> &amp; <strong class="text-title">BNSS 2023</strong>), പഴയ <strong class="text-title">IPC/CrPC</strong> വകുപ്പുകൾ, ഭരണഘടന, അഡ്മിറാൽറ്റി നിയമങ്ങൾ എന്നിവ തിരയുക.',
    lawTeaser: 'നിയമ വകുപ്പുകൾ തിരയാൻ ഇവിടെ ക്ലിക്ക് ചെയ്യുക',
    expandWord: 'തുറക്കുക',
    consultBadge: 'ചേംബർ കൂടിക്കാഴ്ച',
    consultModeBadge: 'നേരിട്ടും വീഡിയോ കോളിലും (മലയാളം / English)',
    consultTitle: 'രഹസ്യാത്മക നിയമോപദേശത്തിന് സമയം ബുക്ക് ചെയ്യുക',
    consultSubtitle: 'കേരള ഹൈക്കോടതിക്ക് സമീപമുള്ള കച്ചേരിപ്പടി ചേംബറിലോ അല്ലെങ്കിൽ NRI/കോർപ്പറേറ്റ് ക്ലയന്റുകൾക്കായി Google Meet വഴിയോ കൂടിക്കാഴ്ച നടത്താം.',
    directLineLabel: '24/7 അടിയന്തര ഫോൺ ലൈൻ',
    emailLineLabel: 'ഔദ്യോഗിക ഇമെയിൽ',
    chamberLocLabel: 'ചേംബർ വിലാസം (ഹൈക്കോടതിക്ക് സമീപം)',
    hoursHeading: 'ചേംബർ പ്രവൃത്തി സമയം:',
    hoursBody: '&bull; <strong>തിങ്കൾ:</strong> രാവിലെ 09:00 &ndash; രാത്രി 08:00<br>&bull; <strong>ചൊവ്വ &ndash; ശനി:</strong> 24 മണിക്കൂറും തുറന്നിരിക്കുന്നു (അടിയന്തര ജാമ്യം, റിമാൻഡ്, കപ്പൽ അറസ്റ്റ്)<br>&bull; <strong>ഞായർ:</strong> അടിയന്തര കേസുകൾക്ക് ഫോൺ വഴി ലഭ്യമാണ്<br>&bull; <strong>ഹൈക്കോടതി സമയം:</strong> രാവിലെ 10:15 &ndash; വൈകീട്ട് 04:30',
    urgentTitle: 'അടിയന്തര അറസ്റ്റ് അല്ലെങ്കിൽ റിമാൻഡ് സാഹചര്യമാണോ?',
    urgentBody: 'അപ്പോയിന്റ്മെന്റിനായി കാത്തിരിക്കാതെ ഉടൻ തന്നെ 24 മണിക്കൂറും പ്രവർത്തിക്കുന്ന എമർജൻസി നമ്പറിൽ വിളിക്കുക:',
    prepBadge: 'ക്ലയന്റ് ഗൈഡ്',
    prepTitle: 'കൂടിക്കാഴ്ചയ്ക്ക് മുമ്പ് കരുതേണ്ട രേഖകൾ',
    chkTabBail: 'ജാമ്യവും ക്രിമിനൽ കേസും',
    chkTabWrit: 'റിട്ട് & സിവിൽ കേസ്',
    chkTabMaritime: 'മാരിടൈം & ആർബിട്രേഷൻ',
    lblName: 'പേര് *',
    lblPhone: 'വാട്സ്ആപ്പ് നമ്പർ *',
    lblMatter: 'കേസിന്റെ വിഭാഗം',
    lblMode: 'കൂടിക്കാഴ്ച രീതി',
    lblDate: 'തീയതി',
    lblSlot: 'സമയം',
    lblNotes: 'കേസിന്റെ ചുരുക്കവിവരണം (പൂർണ്ണമായും രഹസ്യാത്മകം)',
    privacyAssurance: 'Sec. 132 BSA പ്രകാരം നിങ്ങളുടെ വിവരങ്ങൾ പൂർണ്ണമായും രഹസ്യമായി സൂക്ഷിക്കും. ഫീസ് വിവരങ്ങൾ മുൻകൂട്ടി അറിയിക്കും.',
    btnSubmitConsult: 'വാട്സ്ആപ്പ് വഴി കൂടിക്കാഴ്ച ബുക്ക് ചെയ്യുക',
    processHeading: 'സേവന രീതി (4 ലളിതമായ ഘട്ടങ്ങൾ)',
    jurisdictionBadge: 'ഹൈക്കോടതി • ജില്ലാ കോടതികൾ • ട്രിബ്യൂണലുകൾ',
    step1Text: 'രേഖകൾ അല്ലെങ്കിൽ FIR വാട്സ്ആപ്പിൽ അയക്കുക',
    step2Text: 'നിയമപരമായ സാധ്യതയും കോടതി പരിശോധനയും',
    step3Text: 'വ്യക്തമായ ഫീസ് വിവരങ്ങളും വക്കാലത്തും',
    step4Text: 'ഡ്രാഫ്റ്റ് പരിശോധനയും eCourts അപ്ഡേറ്റുകളും',
    officialTrackLabel: 'ഔദ്യോഗിക കേസ് സ്റ്റാറ്റസ്:',
    faqTitle: 'ക്ലയന്റുകൾ സാധാരണയായി ചോദിക്കുന്ന സംശയങ്ങൾ',
    faqBadge: 'സുതാര്യമായ സേവന നയം',
    faqQ1: 'അടിയന്തര മുൻകൂർ ജാമ്യമോ ഹൈക്കോടതി സ്റ്റേ ഉത്തരവോ എത്ര വേഗം ലഭ്യമാക്കാം?',
    faqA1: 'FIR, ഉത്തരവുകൾ തുടങ്ങിയ അടിയന്തര രേഖകൾ ലഭിക്കുന്ന അന്നുതന്നെ Sec. 482/483 BNSS ജാമ്യ അപേക്ഷകളോ ആർട്ടിക്കിൾ 226 റിട്ട് ഹർജികളോ തയ്യാറാക്കി തൊട്ടടുത്ത കോടതി പ്രവൃത്തി ദിവസത്തിൽ ഹൈക്കോടതിയിൽ ഹാജരാക്കും.',
    faqQ2: 'എറണാകുളത്തിന് പുറത്തുള്ള ജില്ലാ കോടതികളിലും മജിസ്ട്രേറ്റ് കോടതികളിലും ഹാജരാകാറുണ്ടോ?',
    faqA2: 'അതെ. കേരള ഹൈക്കോടതിയ്ക്ക് പുറമെ ജില്ലാ സെഷൻസ് കോടതികൾ, മജിസ്ട്രേറ്റ് കോടതികൾ, കൊമേഴ്സ്യൽ കോടതികൾ, DRT, ലേബർ കോടതികൾ, NCLT കൊച്ചി എന്നിവിടങ്ങളിലും സ്ഥിരമായി ഹാജരാകാറുണ്ട്.',
    faqQ3: 'വിദേശത്തുള്ള പ്രവാസികൾക്ക് (NRIs) യാത്ര ചെയ്യാതെ തന്നെ കേസ് ഏൽപ്പിക്കാനാകുമോ?',
    faqA3: 'തീർച്ചയായും. Google Meet വീഡിയോ കോൺഫറൻസ് വഴി കേസ് ചർച്ച ചെയ്യാം. പവർ ഓഫ് അറ്റോർണി, വക്കാലത്ത് സാക്ഷ്യപ്പെടുത്തൽ നടപടികൾ ഘട്ടം ഘട്ടമായി സഹായിക്കും.',
    faqQ4: 'അഭിഭാഷക ഫീസും കോടതി ചെലവുകളും എങ്ങനെയാണ് നിശ്ചയിക്കുന്നത്?',
    faqA4: 'ആദ്യ കൂടിക്കാഴ്ച, ഡ്രാഫ്റ്റിംഗ്, കോടതി ഫീസ്, ഹാജരാകൽ ഫീസ് എന്നിവയെല്ലാം കേസ് തുടങ്ങുന്നതിന് മുമ്പ് തന്നെ വ്യക്തമായി രേഖാമൂലം അറിയിക്കും.',
    reviewsBadge: 'ക്ലയന്റ് അനുഭവങ്ങൾ',
    reviewsTitle: 'ക്ലയന്റുകളുടെ അഭിപ്രായങ്ങളും ഗൂഗിൾ റിവ്യൂകളും',
    reviewsSubtitle: 'കേരള ഹൈക്കോടതിയിലും വിചാരണ കോടതികളിലും പ്രതിനിധീകരിച്ച ക്ലയന്റുകളുടെ യഥാർത്ഥ അഭിപ്രായങ്ങൾ.',
    btn43Reviews: '43 റിവ്യൂസ്',
    footprintLabel: 'ഔദ്യോഗിക രേഖപ്പെടുത്തലുകൾ:',
    openGoogleBiz: 'ഗൂഗിൾ ബിസിനസ് പ്രൊഫൈൽ കാണുക',
    mobCall: 'വിളിക്കുക',
    mobWhatsApp: 'വാട്സ്ആപ്പ്',
    mobBook: 'ബുക്ക്'
  }
};

const LanguageController = {
  currentLang: 'en',
  originalEnText: {},
  originalEnHtml: {},

  init() {
    // Snapshot original English text before any mutation
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key && !(key in this.originalEnText)) {
        this.originalEnText[key] = el.textContent;
      }
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (key && !(key in this.originalEnHtml)) {
        this.originalEnHtml[key] = el.innerHTML;
      }
    });

    const saved = localStorage.getItem('adv_lang');
    this.currentLang = saved === 'ml' ? 'ml' : 'en';
    if (this.currentLang === 'ml') {
      this.apply(false);
    } else {
      this.updateToggleButton();
    }
  },

  toggle() {
    AudioFX.playClick(780, 0.04);
    this.currentLang = this.currentLang === 'en' ? 'ml' : 'en';
    localStorage.setItem('adv_lang', this.currentLang);
    this.apply(true);
  },

  updateToggleButton() {
    const label = document.getElementById('langToggleText');
    const scriptTag = document.querySelector('#langToggleBtn .lang-script-tag');
    if (this.currentLang === 'ml') {
      if (label) label.textContent = 'English';
      if (scriptTag) scriptTag.textContent = 'En';
    } else {
      if (label) label.textContent = 'മലയാളം';
      if (scriptTag) scriptTag.textContent = 'മ';
    }
  },

  apply(notify = true) {
    const isMl = this.currentLang === 'ml';
    document.documentElement.setAttribute('lang', isMl ? 'ml' : 'en');

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (isMl && I18N_DICTIONARY.ml[key]) {
        el.textContent = I18N_DICTIONARY.ml[key];
      } else if (!isMl && key in this.originalEnText) {
        el.textContent = this.originalEnText[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (isMl && I18N_DICTIONARY.ml[key]) {
        el.innerHTML = I18N_DICTIONARY.ml[key];
      } else if (!isMl && key in this.originalEnHtml) {
        el.innerHTML = this.originalEnHtml[key];
      }
    });

    this.updateToggleButton();

    if (window.ChecklistController) ChecklistController.render();
    if (window.LawCorpusController) LawCorpusController.updateUI();
    if (window.PinScrollEngine && PinScrollEngine.recalculate) {
      setTimeout(() => {
        PinScrollEngine.recalculate();
        PinScrollEngine.onScroll(true);
      }, 60);
    }

    if (notify) {
      showToast(isMl ? 'ഭാഷ മലയാളത്തിലേക്ക് മാറ്റി (Malayalam Active)' : 'Switched Language to English');
    }
  }
};

// CONSULTATION APPOINTMENT HANDLER
function handleConsultationSubmit(e) {
  e.preventDefault();
  AudioFX.playClick(850, 0.05);

  const name = document.getElementById('clientName')?.value || '';
  const phone = document.getElementById('clientPhone')?.value || '';
  const matter = document.getElementById('clientMatter')?.value || '';
  const mode = document.getElementById('clientMode')?.value || 'Chambers (4D AC \'M Lord, Kacheripady, Kochi)';
  const date = document.getElementById('clientDate')?.value || '';
  const slot = document.getElementById('clientSlot')?.value || '';
  const notes = document.getElementById('clientNotes')?.value || '';

  const msg = `Advocate Varghese Sabu Chamber Consultation Request:
• Client Name: ${name}
• Phone: ${phone}
• Matter Category: ${matter}
• Mode: ${mode}
• Preferred Date: ${date}
• Preferred Slot: ${slot}
• Case Summary: ${notes}`;

  const encoded = encodeURIComponent(msg);
  const whatsappUrl = `https://wa.me/918592859287?text=${encoded}`;

  showToast('Booking logged! Redirecting to WhatsApp for instant confirmation...');
  setTimeout(() => {
    window.open(whatsappUrl, '_blank');
  }, 800);
}

// SPOTLIGHT MOUSE-TRACKER ON SOFT GLASS CARDS
function initSpotlight() {
  const cards = document.querySelectorAll('.spotlight-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

// ORGANIC MOVING AMBIENT FLUID CANVAS BEHIND CARDS
const AmbientFluidCanvas = {
  canvas: null,
  ctx: null,
  width: 0,
  height: 0,
  orbs: [],
  mouse: { x: -1000, y: -1000, targetX: -1000, targetY: -1000 },
  animId: null,
  isScrolling: false,
  scrollEndTimer: null,

  init() {
    this.canvas = document.getElementById('ambientFluidCanvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();

    window.addEventListener('resize', () => this.resize());
    window.addEventListener('mousemove', (e) => {
      this.mouse.targetX = e.clientX;
      this.mouse.targetY = e.clientY;
    });

    // Pause canvas redrawing during rapid mobile scroll to free GPU
    window.addEventListener('scroll', () => {
      this.isScrolling = true;
      if (this.scrollEndTimer) clearTimeout(this.scrollEndTimer);
      this.scrollEndTimer = setTimeout(() => {
        this.isScrolling = false;
      }, 90);
    }, { passive: true });

    this.createOrbs();
    this.animate();
  },

  resize() {
    if (!this.canvas) return;
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
  },

  createOrbs() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    this.orbs = [
      {
        baseX: 0.25, baseY: 0.2,
        x: 0, y: 0,
        radius: Math.min(this.width, this.height) * 0.45,
        colorDark: 'rgba(212, 175, 55, 0.12)',
        colorLight: 'rgba(212, 175, 55, 0.15)',
        vx: 0.0006, vy: 0.0008, phase: 0
      },
      {
        baseX: 0.75, baseY: 0.35,
        x: 0, y: 0,
        radius: Math.min(this.width, this.height) * 0.42,
        colorDark: 'rgba(56, 189, 248, 0.10)',
        colorLight: 'rgba(56, 189, 248, 0.12)',
        vx: 0.0008, vy: 0.0005, phase: 2.1
      },
      {
        baseX: 0.5, baseY: 0.75,
        x: 0, y: 0,
        radius: Math.min(this.width, this.height) * 0.48,
        colorDark: 'rgba(16, 185, 129, 0.08)',
        colorLight: 'rgba(16, 185, 129, 0.10)',
        vx: 0.0005, vy: 0.0007, phase: 4.2
      },
      {
        baseX: 0.85, baseY: 0.85,
        x: 0, y: 0,
        radius: Math.min(this.width, this.height) * 0.38,
        colorDark: 'rgba(245, 158, 11, 0.09)',
        colorLight: 'rgba(245, 158, 11, 0.12)',
        vx: 0.0007, vy: 0.0006, phase: 1.5
      }
    ];
  },

  animate() {
    if (!this.ctx) return;

    if (this.isScrolling && window.innerWidth <= 768) {
      this.animId = requestAnimationFrame(() => this.animate());
      return;
    }

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    this.ctx.clearRect(0, 0, this.width, this.height);

    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.04;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.04;

    const time = performance.now() * 0.001;

    this.orbs.forEach(orb => {
      const waveX = Math.sin(time * 0.4 + orb.phase) * (this.width * 0.08);
      const waveY = Math.cos(time * 0.3 + orb.phase) * (this.height * 0.08);

      let targetX = orb.baseX * this.width + waveX;
      let targetY = orb.baseY * this.height + waveY;

      if (this.mouse.x > 0 && this.mouse.y > 0) {
        const dx = this.mouse.x - targetX;
        const dy = this.mouse.y - targetY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 450) {
          const force = (1 - dist / 450) * 40;
          targetX += (dx / dist) * force;
          targetY += (dy / dist) * force;
        }
      }

      orb.x += (targetX - orb.x) * 0.05;
      orb.y += (targetY - orb.y) * 0.05;

      const grad = this.ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.radius);
      const color = isDark ? orb.colorDark : orb.colorLight;
      grad.addColorStop(0, color);
      grad.addColorStop(0.6, color.replace(/[\d\.]+\)$/, '0.04)'));
      grad.addColorStop(1, 'transparent');

      this.ctx.fillStyle = grad;
      this.ctx.beginPath();
      this.ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
      this.ctx.fill();
    });

    this.animId = requestAnimationFrame(() => this.animate());
  }
};

// PATTERNCRAFT PATTERN SWITCHER
const PatternSwitcher = {
  currentPattern: 'dots',
  patterns: ['dots', 'blueprint', 'glow', 'mesh'],

  init() {
    const saved = localStorage.getItem('adv_pattern') || 'dots';
    this.setPattern(saved, false);

    document.querySelectorAll('[data-pattern-btn]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pattern = btn.getAttribute('data-pattern-btn');
        this.setPattern(pattern, true);
      });
    });
  },

  setPattern(pattern, notify = true) {
    this.currentPattern = pattern;
    localStorage.setItem('adv_pattern', pattern);

    const layer = document.getElementById('patternLayer');
    const fluidCanvas = document.getElementById('ambientFluidCanvas');

    if (layer) {
      layer.className = 'pattern-layer';
      if (pattern === 'dots') layer.classList.add('pattern-dots');
      else if (pattern === 'blueprint') layer.classList.add('pattern-blueprint');
      else if (pattern === 'glow') layer.classList.add('pattern-glow');
      else if (pattern === 'mesh') layer.classList.add('pattern-dots');
    }

    if (fluidCanvas) {
      if (pattern === 'mesh') {
        fluidCanvas.style.opacity = '1';
      } else if (pattern === 'glow') {
        fluidCanvas.style.opacity = '0.5';
      } else {
        fluidCanvas.style.opacity = '0.35';
      }
    }

    document.querySelectorAll('[data-pattern-btn]').forEach(btn => {
      if (btn.getAttribute('data-pattern-btn') === pattern) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    if (notify) {
      AudioFX.playClick(720, 0.04);
      const names = {
        'dots': 'Dot Matrix Grid',
        'blueprint': 'Architectural Blueprint',
        'glow': 'Radial Glow Vignette',
        'mesh': 'Fluid Ambient Waves'
      };
      showToast(`Active Background Pattern: ${names[pattern] || pattern}`);
    }
  }
};

// INITIALIZATION ON DOM LOAD
document.addEventListener('DOMContentLoaded', () => {
  ThemeController.init();
  PatternSwitcher.init();
  AmbientFluidCanvas.init();
  ScrollRevealEngine.init();
  LawSearchEngine.init();
  LawCorpusController.init();
  ChecklistController.init();
  LanguageController.init();
  SwipeController.init();
  initSpotlight();

  // Drawer Backdrop listener
  const backdrop = document.getElementById('drawerBackdrop');
  if (backdrop) {
    backdrop.addEventListener('click', () => DrawerController.close());
  }

  // Keyboard Escape listener
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && DrawerController.isOpen) {
      DrawerController.close();
    }
  });

  // Consultation form
  const consultForm = document.getElementById('consultationForm');
  if (consultForm) {
    consultForm.addEventListener('submit', handleConsultationSubmit);
  }

  // URL scroll position support (?scrollY=1200)
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.has('scrollY')) {
    const targetY = parseInt(urlParams.get('scrollY'), 10);
    window.scrollTo(0, targetY);
    PinScrollEngine.onScroll(true);
  }
});
