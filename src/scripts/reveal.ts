/**
 * Scroll reveal (docs/05 I-07, I-11, I-22): adds .is-visible once an element enters the
 * viewport. CSS only hides [data-reveal] elements while JS runs, and reduced motion shows
 * them immediately, so content is never lost.
 */
export function initReveal(): void {
  const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    // Threshold 0 + bottom margin also works for elements taller than the viewport.
    { threshold: 0, rootMargin: '0px 0px -10% 0px' },
  );
  elements.forEach((el) => observer.observe(el));
}
