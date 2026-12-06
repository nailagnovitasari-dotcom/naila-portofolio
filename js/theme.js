/**
 * theme.js - Theme toggle (light/dark)
 * - Reads stored preference, falls back to system preference.
 * - Applies theme on load and persists user choice.
 * - Updates button state, icon, and accessible label/title.
 * - Safe if toggle element is missing; listener bound once.
 */
(function initTheme() {
  const STORAGE_KEY = 'naila-theme';
  const root = document.documentElement;
  const media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  const getStored = () => {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === 'dark' || value === 'light' ? value : null;
    } catch (_) {
      return null;
    }
  };

  const getPreferred = () => getStored() || (media && media.matches ? 'dark' : 'light');

  const updateToggle = (btn, theme) => {
    if (!btn) return;
    const isDark = theme === 'dark';
    const label = isDark
      ? 'Dark mode active. Switch to light mode'
      : 'Light mode active. Switch to dark mode';
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
    const icon = btn.querySelector('.theme-toggle-icon');
    if (icon) icon.setAttribute('data-icon', isDark ? 'moon' : 'sun');
    const text = btn.querySelector('.visually-hidden');
    if (text) text.textContent = isDark ? 'Dark mode active' : 'Light mode active';
  };

  const applyTheme = (theme, persist = false) => {
    const next = theme === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    root.style.colorScheme = next;
    updateToggle(document.querySelector('.theme-toggle'), next);
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, next); } catch (_) { /* ignore */ }
    }
  };

  const bindToggle = () => {
    const btn = document.querySelector('.theme-toggle');
    if (!btn || btn.dataset.themeBound) return;
    btn.dataset.themeBound = 'true';
    btn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark', true);
    });
    updateToggle(btn, root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
  };

  applyTheme(getPreferred());
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindToggle, { once: true });
  } else {
    bindToggle();
  }

  if (media) {
    const handleChange = (e) => {
      if (!getStored()) applyTheme(e.matches ? 'dark' : 'light');
    };
    if (media.addEventListener) media.addEventListener('change', handleChange);
    else if (media.addListener) media.addListener(handleChange);
  }
})();
