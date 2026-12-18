import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const ScrollToTop: React.FC = () => {
  const { pathname, state } = useLocation();
  const keepScroll = Boolean(state?.keepScroll);

  useEffect(() => {
    if (keepScroll) {
      return;
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, keepScroll]);

  return null;
};
