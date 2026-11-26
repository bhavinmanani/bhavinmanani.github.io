/**
 * Copy-to-clipboard buttons (docs/05 I-14). Buttons start hidden and are only revealed when
 * the Clipboard API is available. Result is shown on the button and announced via a live
 * region; on failure the address stays visible for manual copying.
 */
export function initCopyButtons(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-copy]');
  if (!buttons.length || !navigator.clipboard?.writeText) return;

  buttons.forEach((button) => {
    const label = button.querySelector<HTMLElement>('[data-copy-label]');
    const status = document.getElementById(button.dataset.copyStatus ?? '');
    const idle = label?.textContent ?? '';
    let timer: number | undefined;

    button.hidden = false;
    button.addEventListener('click', async () => {
      const value = button.dataset.copy ?? '';
      let message: string;
      try {
        await navigator.clipboard.writeText(value);
        message = button.dataset.done ?? 'Copied';
        if (label) label.textContent = message;
      } catch {
        message = button.dataset.failed ?? 'Copying failed.';
      }
      if (status) status.textContent = message;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (label) label.textContent = idle;
        if (status) status.textContent = '';
      }, 2000);
    });
  });
}
