import { useState, useEffect } from 'react';

/**
 * useViewport Hook
 * Measures window dimensions, detects short-height or mobile viewports,
 * and attaches a ResizeObserver to sync the header height to --header-h.
 */
export function useViewport(headerRef) {
  const [viewport, setViewport] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1024,
    height: typeof window !== 'undefined' ? window.innerHeight : 768,
    isShort: typeof window !== 'undefined' ? window.innerHeight < 800 : false,
    isMobile: typeof window !== 'undefined' ? window.innerWidth < 768 : false
  });

  useEffect(() => {
    function handleResize() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      setViewport({
        width,
        height,
        isShort: height < 800,
        isMobile: width < 768
      });
    }

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Update --header-h custom property
  useEffect(() => {
    if (!headerRef || !headerRef.current) return;

    const el = headerRef.current;
    const updateHeaderH = () => {
      const h = el.offsetHeight || 68;
      document.documentElement.style.setProperty('--header-h', `${h}px`);
    };

    updateHeaderH();

    let observer;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => updateHeaderH());
      observer.observe(el);
    }

    return () => {
      if (observer) observer.disconnect();
    };
  }, [headerRef]);

  return viewport;
}
