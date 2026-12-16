import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const pageTitles: Record<string, string> = {
  '/': 'Home',
  '/phones': 'Phones',
  '/tablets': 'Tablets',
  '/accessories': 'Accessories',
  '/favorites': 'Favorites',
  '/cart': 'Cart',
};

export const PageTitle = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const isProductDetailsPage =
      pathname.startsWith('/phones/') ||
      pathname.startsWith('//tablets/') ||
      pathname.startsWith('/accessories/');

    if (isProductDetailsPage) {
      return;
    }

    document.title = `${pageTitles[pathname] || 'Page not found'} | Nice Gadgets`;
  }, [pathname]);

  return null;
};
