import { useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const isProductPath = (path: string) => path.startsWith('/product/');

export function ScrollToTop() {
  const { pathname, state } = useLocation();
  const navigationType = useNavigationType();
  const previousPathname = useRef(pathname);

  useLayoutEffect(() => {
    if (previousPathname.current === pathname) {
      return;
    }

    const isProductChange =
      isProductPath(previousPathname.current) && isProductPath(pathname);

    previousPathname.current = pathname;

    if (navigationType !== 'POP' && !state?.keepScroll) {
      window.scrollTo({
        top: 0,
        behavior: isProductChange ? 'smooth' : 'auto',
      });
    }
  }, [pathname, navigationType, state]);

  return null;
}
