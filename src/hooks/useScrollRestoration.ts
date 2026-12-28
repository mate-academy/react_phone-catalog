import { useCallback, useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const RESTORE_TIMEOUT_MS = 2000;
const positions = new Map<string, number>();

const jumpTo = (top: number) => window.scrollTo({ top, behavior: 'instant' });

/**
 * New pages open at the top; Back/Forward returns to where the visitor was.
 * Returns a callback to run once the previous page has left the screen,
 * because only then does the restored page have its own height.
 */
export function useScrollRestoration(routeKey: string) {
  const { key } = useLocation();
  const navigationType = useNavigationType();
  const keyRef = useRef(key);
  const routeRef = useRef<string | null>(null);
  const pendingRef = useRef<number | null>(null);

  useEffect(() => {
    window.history.scrollRestoration = 'manual';

    const onScroll = () => positions.set(keyRef.current, window.scrollY);

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const saved = positions.get(key) ?? 0;

    keyRef.current = key;

    if (routeRef.current === routeKey) {
      // Same page, new URL (filters, colour, storage): stay in place.
      positions.set(key, window.scrollY);

      return;
    }

    routeRef.current = routeKey;
    pendingRef.current = navigationType === 'POP' && saved > 0 ? saved : null;

    if (pendingRef.current === null) {
      jumpTo(0);
    }
  }, [key, routeKey, navigationType]);

  return useCallback(() => {
    const target = pendingRef.current;

    pendingRef.current = null;

    if (target === null) {
      return;
    }

    const deadline = performance.now() + RESTORE_TIMEOUT_MS;

    const restore = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;

      if (max >= target || performance.now() > deadline) {
        jumpTo(Math.min(target, max));
      } else {
        window.requestAnimationFrame(restore);
      }
    };

    window.requestAnimationFrame(restore);
  }, []);
}
