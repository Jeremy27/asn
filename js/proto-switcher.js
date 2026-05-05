/* ============================================================
   Proto switcher — TEMPORAIRE
   Bascule thème (4 options) et favicon (2 options) en live.
   À supprimer après validation.
   Persistance via localStorage : proto-theme, proto-favicon.
   ============================================================ */
(function () {
  const THEME_KEY = 'proto-theme';
  const FAVICON_KEY = 'proto-favicon';

  const THEMES = {
    'dark':       { label: 'Dark (rouge sang)',   class: null },
    'dark-slate': { label: 'Dark Slate (or)',     class: 'theme-dark-slate' },
    'light-a':    { label: 'Light A (bleu nuit)', class: 'theme-light-a' },
    'light-b':    { label: 'Light B (or vieilli)',class: 'theme-light-b' }
  };
  const ALL_THEME_CLASSES = Object.values(THEMES).map(t => t.class).filter(Boolean);

  const savedTheme = localStorage.getItem(THEME_KEY) || 'light-a';
  const savedFavicon = localStorage.getItem(FAVICON_KEY) || 'dark';

  applyTheme(savedTheme);
  applyFavicon(savedFavicon);

  const style = document.createElement('style');
  style.textContent = `
    .proto-switcher {
      position: fixed; bottom: 1rem; left: 1rem; z-index: 200;
      background: rgba(15, 23, 42, .94);
      color: #fff;
      padding: .85rem 1rem .75rem;
      border-radius: .75rem;
      box-shadow: 0 10px 30px rgba(0, 0, 0, .35);
      font-family: ui-sans-serif, system-ui, -apple-system, sans-serif;
      font-size: .8125rem;
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      max-width: 280px;
    }
    .proto-switcher-title {
      font-weight: 600; font-size: .65rem; text-transform: uppercase;
      letter-spacing: .1em; color: #94a3b8;
      margin-bottom: .55rem;
    }
    .proto-switcher-row {
      display: flex; align-items: center; gap: .5rem;
      margin-bottom: .4rem;
    }
    .proto-switcher-row:last-child { margin-bottom: 0; }
    .proto-switcher-label {
      flex: 0 0 50px; opacity: .75; font-weight: 500;
    }
    .proto-switcher-select {
      flex: 1; padding: .35rem .5rem;
      background: rgba(255, 255, 255, .08);
      color: #fff;
      border: 1px solid rgba(255, 255, 255, .1);
      border-radius: .4rem;
      font-size: .75rem; font-weight: 500;
      cursor: pointer;
      appearance: none;
      -webkit-appearance: none;
      background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'><path d='M3 5l3 3 3-3' stroke='%23cbd5e1' stroke-width='1.5' fill='none' stroke-linecap='round' stroke-linejoin='round'/></svg>");
      background-repeat: no-repeat;
      background-position: right .5rem center;
      background-size: 12px;
      padding-right: 1.5rem;
    }
    .proto-switcher-select option { background: #0f172a; color: #fff; }
    .proto-switcher-toggle {
      display: inline-flex; flex: 1;
      background: rgba(255, 255, 255, .08);
      border-radius: 999px; padding: 2px;
    }
    .proto-switcher-toggle button {
      flex: 1; padding: .3rem .6rem;
      border-radius: 999px;
      color: #cbd5e1; font-size: .75rem; font-weight: 500;
      cursor: pointer; white-space: nowrap;
      transition: background-color .15s, color .15s;
      border: 0; background: transparent;
    }
    .proto-switcher-toggle button:hover { color: #fff; }
    .proto-switcher-toggle button.active {
      background: #fff; color: #0f172a; font-weight: 600;
    }
    .proto-switcher-close {
      position: absolute; top: 4px; right: 8px;
      color: #64748b; font-size: 1.1rem; line-height: 1;
      cursor: pointer; border: 0; background: transparent;
      padding: 2px;
    }
    .proto-switcher-close:hover { color: #fff; }
    @media (max-width: 480px) {
      .proto-switcher {
        bottom: auto; top: 5rem; left: auto; right: 1rem;
        max-width: 220px;
      }
    }
  `;
  document.head.appendChild(style);

  const themeOptions = Object.entries(THEMES)
    .map(([value, t]) => `<option value="${value}">${t.label}</option>`)
    .join('');

  const panel = document.createElement('div');
  panel.className = 'proto-switcher';
  panel.innerHTML = `
    <button type="button" class="proto-switcher-close" aria-label="Fermer le switcher">×</button>
    <div class="proto-switcher-title">Proto switcher</div>
    <div class="proto-switcher-row">
      <span class="proto-switcher-label">Thème</span>
      <select class="proto-switcher-select" data-control="theme">${themeOptions}</select>
    </div>
    <div class="proto-switcher-row">
      <span class="proto-switcher-label">Favicon</span>
      <div class="proto-switcher-toggle" data-toggle="favicon">
        <button type="button" data-value="dark">Bleu</button>
        <button type="button" data-value="light">Ivoire</button>
      </div>
    </div>
  `;
  document.body.appendChild(panel);

  panel.querySelector('.proto-switcher-close').addEventListener('click', () => {
    panel.style.display = 'none';
  });

  const themeSelect = panel.querySelector('[data-control="theme"]');
  themeSelect.value = savedTheme;
  themeSelect.addEventListener('change', () => {
    const v = themeSelect.value;
    localStorage.setItem(THEME_KEY, v);
    applyTheme(v);
  });

  const faviconToggle = panel.querySelector('[data-toggle="favicon"]');
  setActive(faviconToggle, savedFavicon);
  faviconToggle.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-value]');
    if (!btn) return;
    const v = btn.dataset.value;
    localStorage.setItem(FAVICON_KEY, v);
    applyFavicon(v);
    setActive(faviconToggle, v);
  });

  function setActive(toggle, value) {
    toggle.querySelectorAll('button').forEach(b => {
      b.classList.toggle('active', b.dataset.value === value);
    });
  }

  function applyTheme(value) {
    const theme = THEMES[value] || THEMES['light-a'];
    document.body.classList.remove(...ALL_THEME_CLASSES);
    if (theme.class) document.body.classList.add(theme.class);
  }

  function applyFavicon(value) {
    const file = value === 'light' ? '/img/favicon-an-light.svg' : '/img/favicon-an-dark.svg';
    document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]').forEach(link => {
      link.href = file;
    });
  }
})();
