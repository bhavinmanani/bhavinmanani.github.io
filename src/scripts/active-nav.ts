/**
 * Header behaviour on the home page (docs/05 I-02, I-03, I-05, I-17):
 * - bottom border once the page scrolls,
 * - active section in the nav (aria-current="location") with a sliding indicator,
 * - the language switch keeps the current #section when changing language.
 */
export function initActiveNav(): void {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  if (!header) return;

  // Header elevation: a 1px sentinel at the top of the page.
  const sentinel = document.createElement('div');
  sentinel.setAttribute('aria-hidden', 'true');
  sentinel.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:1px;';
  document.body.prepend(sentinel);
  new IntersectionObserver(([entry]) => {
    header.toggleAttribute('data-scrolled', !entry?.isIntersecting);
  }).observe(sentinel);

  const links = [...header.querySelectorAll<HTMLAnchorElement>('[data-nav-list] a')];
  const indicator = header.querySelector<HTMLElement>('[data-nav-indicator]');
  const langLinks = [...document.querySelectorAll<HTMLAnchorElement>('[data-lang-link]')];
  const sections = [...document.querySelectorAll<HTMLElement>('main section[id]')];
  if (!sections.length) return;

  const moveIndicator = () => {
    if (!indicator) return;
    const active = links.find((link) => link.hasAttribute('aria-current'));
    if (!active || !active.offsetParent) {
      indicator.classList.remove('is-on');
      return;
    }
    const pad = parseFloat(getComputedStyle(active).paddingLeft);
    indicator.style.setProperty('--x', `${active.offsetLeft + pad}px`);
    indicator.style.setProperty('--w', `${active.offsetWidth - 2 * pad}px`);
    indicator.classList.add('is-on');
  };

  const setActive = (id: string | null) => {
    links.forEach((link) => {
      if (id && link.hash === `#${id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    langLinks.forEach((link) => (link.hash = id ? `#${id}` : ''));
    moveIndicator();
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.id);
      }
    },
    { rootMargin: '-40% 0px -55% 0px' },
  );
  sections.forEach((section) => observer.observe(section));

  // Back at the top (hero): no active section.
  const hero = document.querySelector('[data-hero]');
  if (hero) {
    new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setActive(null);
      },
      { rootMargin: '-40% 0px -55% 0px' },
    ).observe(hero);
  }

  addEventListener('resize', moveIndicator);
}
