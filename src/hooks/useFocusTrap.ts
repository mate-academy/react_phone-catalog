import { RefObject, useEffect } from 'react';

const focusable = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select',
  'textarea',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

/** Traps Tab inside `ref`, closes on Escape and restores focus on exit. */
export function useFocusTrap(
  ref: RefObject<HTMLElement>,
  active: boolean,
  onEscape: () => void,
) {
  useEffect(() => {
    const container = ref.current;

    if (!active || !container) {
      return undefined;
    }

    const previous = document.activeElement as HTMLElement | null;
    const first = container.querySelector<HTMLElement>('[data-autofocus]');

    (first ?? container.querySelector<HTMLElement>(focusable))?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onEscape();

        return;
      }

      if (event.key !== 'Tab') {
        return;
      }

      const items = Array.from(
        container.querySelectorAll<HTMLElement>(focusable),
      ).filter(item => item.offsetParent !== null);

      if (!items.length) {
        return;
      }

      const firstItem = items[0];
      const lastItem = items[items.length - 1];

      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      previous?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);
}
