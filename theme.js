// Light and dark theme. Follows the device setting until the visitor picks one.
// Loaded in <head> without defer so the right theme is set before the page paints.
(function () {
  const root = document.documentElement;
  const dark = window.matchMedia('(prefers-color-scheme: dark)');
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;

  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : dark.matches;
  const sv = root.lang === 'sv';
  function label(button) {
    const d = isDark();
    button.setAttribute('aria-pressed', String(d));
    button.setAttribute('aria-label', sv ? (d ? 'Byt till ljust läge' : 'Byt till mörkt läge')
                                         : (d ? 'Switch to light mode' : 'Switch to dark mode'));
  }

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.theme');
    if (!button) return;
    label(button);
    button.addEventListener('click', () => {
      const next = isDark() ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      label(button);
    });
    dark.addEventListener('change', () => label(button));
  });
})();
