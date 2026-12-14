import { useLocation, useNavigate } from 'react-router-dom';

export const useBackNavigation = (fallback = '/') => {
  const navigate = useNavigate();
  const { state } = useLocation();

  return () => {
    if (state?.fromApp === true) {
      navigate(-1);
    } else {
      navigate(fallback, { replace: true });
    }
  };
};
