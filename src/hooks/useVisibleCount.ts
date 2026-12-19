import { useEffect, useState } from 'react';

const getCount = () => {
  if (window.innerWidth >= 1200) {
    return 4;
  }

  if (window.innerWidth >= 640) {
    return 3;
  }

  return 2;
};

export function useVisibleCount() {
  const [count, setCount] = useState(getCount);

  useEffect(() => {
    const onResize = () => setCount(getCount());

    window.addEventListener('resize', onResize);

    return () => window.removeEventListener('resize', onResize);
  }, []);

  return count;
}
