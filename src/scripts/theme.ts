/**
 * Theme toggle (docs/05 I-06). The initial theme is applied by the inline script in
 * BaseLayout before first paint; this module only handles clicks and remembers the choice.
 */
const STORAGE_KEY = 'theme';

export function initThemeToggle(): void {
  const root = document.documentElement;
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]');
  const isDark = () => root.dataset.theme !== 'light';
  const sync = () => buttons.forEach((b) => b.setAttribute('aria-pressed', String(isDark())));

  sync();
  buttons.forEach((button) =>
    button.addEventListener('click', () => {
      root.dataset.theme = isDark() ? 'light' : 'dark';
      try {
        localStorage.setItem(STORAGE_KEY, root.dataset.theme);
      } catch {
        // Storage can be blocked (private mode); the toggle still works for this page view.
      }
      sync();
    }),
  );
}
