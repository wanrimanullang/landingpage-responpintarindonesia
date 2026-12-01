import React, { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../context/language-context';

/**
 * Tombol melayang "Kembali ke atas" dengan cincin progres scroll jade.
 * Diposisikan di kanan bawah, tepat di atas tombol floating chat widget.
 */
export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const prefersReduced = useReducedMotion();
  const { locale } = useLanguage();
  const label = locale === 'en' ? 'Back to top' : 'Kembali ke atas';

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY || document.documentElement.scrollTop;
      const maxScroll =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setVisible(top > 360);
      setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, top / maxScroll)) : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    if (prefersReduced) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    window.dispatchEvent(new CustomEvent('respin:scroll-top'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={label}
      title={label}
      className={`rp-no-print rp-scroll-top-btn ${visible ? 'is-visible' : ''}`}
      style={{
        transition: prefersReduced
          ? 'none'
          : 'opacity 0.3s ease, transform 0.3s ease, border-color 0.25s ease, box-shadow 0.25s ease, background-color 0.25s ease',
      }}
    >
      {/* Cincin progres scroll jade */}
      <svg
        viewBox="0 0 48 48"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '-1px',
          width: '48px',
          height: '48px',
          transform: 'rotate(-90deg)',
          pointerEvents: 'none',
        }}
      >
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="var(--rp-jade)"
          strokeOpacity="0.7"
          strokeWidth="1.5"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
        />
      </svg>

      {/* Ikon panah ke atas */}
      <svg
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
        style={{ width: '18px', height: '18px', position: 'relative' }}
      >
        <path
          d="M10 15V5M10 5L5.5 9.5M10 5L14.5 9.5"
          stroke="var(--rp-jade)"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
