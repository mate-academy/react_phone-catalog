import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const ScrollToTop = () => {
  const { pathname, state } = useLocation();

  useLayoutEffect(() => {
    if (state === true) {
      return;
    }

    window.scrollTo(0, 0);
  }, [pathname, state]);

  return null;
};
