import { useEffect, useState } from 'react';

/**
 * Tracks whether the viewport has scrolled past a pixel threshold.
 * Only updates React state when the boolean crosses the threshold.
 */
export function useScrolled(threshold = 24): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      const next = window.scrollY > threshold;
      setScrolled((prev) => (prev !== next ? next : prev));
    };

    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    return () => window.removeEventListener('scroll', checkScroll);
  }, [threshold]);

  return scrolled;
}
