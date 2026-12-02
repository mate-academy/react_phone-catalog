import { useEffect } from 'react';

const SITE_NAME = 'Nice Gadgets';

export const usePageTitle = (pageName?: string) => {
  useEffect(() => {
    document.title = pageName ? `${SITE_NAME} | ${pageName}` : SITE_NAME;
  }, [pageName]);
};
