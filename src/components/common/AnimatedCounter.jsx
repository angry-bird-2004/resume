import React, { useEffect, useRef, useState } from 'react';

/**
 * Smoothly animates numeric values (e.g. "100%", "15+", "4+", "24-HR")
 * when scrolled into view.
 */
export default function AnimatedCounter({ value, duration = 1100 }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const match = String(value).match(/^(\d+)(.*)$/);
    if (!match) {
      setDisplay(value);
      return undefined;
    }

    const target = parseInt(match[1], 10);
    const suffix = match[2] || '';
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setDisplay(value);
      return undefined;
    }

    let rafId = null;

    const runAnimation = () => {
      const start = performance.now();
      const tick = (now) => {
        const elapsed = now - start;
        const progress = Math.min(1, elapsed / duration);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        setDisplay(`${current}${suffix}`);
        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        }
      };
      rafId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (rafId) window.cancelAnimationFrame(rafId);
          runAnimation();
        } else {
          if (rafId) window.cancelAnimationFrame(rafId);
          setDisplay(`0${suffix}`);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [value, duration]);

  return <span ref={ref}>{display}</span>;
}
