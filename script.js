(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const yearEl = document.getElementById('year');

  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') {
    root.setAttribute('data-theme', saved);
    updateIcon(saved);
  } else {
    updateIcon(getCurrentTheme());
  }

  function getCurrentTheme() {
    return root.getAttribute('data-theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }

  function toggleTheme() {
    const next = getCurrentTheme() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateIcon(next);
  }

  function updateIcon(theme) {
    if (!themeIcon) return;
    themeIcon.setAttribute('data-icon', theme === 'dark' ? 'solar:sun-2-line-duotone' : 'solar:moon-line-duotone');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})(); 