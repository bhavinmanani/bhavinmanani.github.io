/**
 * Mobile menu as a disclosure (docs/05 A.2, I-04): toggles a panel below the header.
 * Closes on Esc (focus returns to the button), link selection, outside click and when the
 * viewport reaches the desktop breakpoint.
 */
export function initMobileMenu(): void {
  const button = document.querySelector<HTMLButtonElement>('[data-menu-button]');
  const panel = document.getElementById('mobile-nav');
  if (!button || !panel) return;

  const labelOpen = button.dataset.labelOpen ?? 'Menu';
  const labelClose = button.dataset.labelClose ?? 'Close menu';

  const setOpen = (open: boolean) => {
    panel.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? labelClose : labelOpen);
  };

  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  panel.addEventListener('click', (event) => {
    if ((event.target as Element).closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });
  document.addEventListener('click', (event) => {
    const target = event.target as Node;
    if (
      button.getAttribute('aria-expanded') === 'true' &&
      !panel.contains(target) &&
      !button.contains(target)
    )
      setOpen(false);
  });
  matchMedia('(min-width: 768px)').addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });
}
