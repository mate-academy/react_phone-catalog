import { useCallback, useEffect, useRef, useState } from 'react';

type UseHorizontalTrackScrollOptions = {
  itemSelector?: string;
  depsCount?: number;
};

export const useHorizontalTrackScroll = <
  T extends HTMLElement = HTMLDivElement,
>({
  itemSelector = '[data-slider-item]',
  depsCount = 0,
}: UseHorizontalTrackScrollOptions = {}) => {
  const trackRef = useRef<T | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateScrollButtons = useCallback(() => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    const maxScrollLeft = track.scrollWidth - track.clientWidth;

    setCanScrollPrev(track.scrollLeft > 2);
    setCanScrollNext(track.scrollLeft < maxScrollLeft - 2);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);

    return () => {
      window.removeEventListener('resize', updateScrollButtons);
    };
  }, [updateScrollButtons, depsCount]);

  const scrollByStep = useCallback(
    (direction: 'prev' | 'next') => {
      const track = trackRef.current;

      if (!track) {
        return;
      }

      const cards = Array.from(
        track.querySelectorAll<HTMLElement>(itemSelector),
      );

      if (cards.length === 0) {
        return;
      }

      const computedStyle = getComputedStyle(track);
      const gap =
        Number.parseFloat(computedStyle.columnGap || computedStyle.gap) || 16;
      const cardStep = cards[0].offsetWidth + gap;
      const visibleCount = Math.max(
        1,
        Math.floor((track.clientWidth + gap) / cardStep),
      );
      const jump = visibleCount * cardStep;

      const maxScrollLeft = Math.max(0, track.scrollWidth - track.clientWidth);
      const targetLeft =
        direction === 'next'
          ? Math.min(maxScrollLeft, track.scrollLeft + jump)
          : Math.max(0, track.scrollLeft - jump);

      track.scrollTo({
        left: targetLeft,
        behavior: 'smooth',
      });
    },
    [itemSelector],
  );

  return {
    trackRef,
    canScrollPrev,
    canScrollNext,
    updateScrollButtons,
    scrollByStep,
  };
};
