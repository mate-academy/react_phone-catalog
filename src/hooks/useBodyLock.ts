import { useEffect } from 'react';

export function useBodyLock(locked: boolean) {
  useEffect(() => {
    if (!locked) {
      return undefined;
    }

    const previous = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previous;
    };
  }, [locked]);
}
