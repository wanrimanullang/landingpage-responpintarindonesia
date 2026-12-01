import React, { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Tombol melayang "Kembali ke atas" dengan cincin progres scroll jade.
 * Diposisikan di kanan bawah, tepat di atas tombol floating chat widget.
 */
export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const prefersReduced = useReducedMotion();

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
      aria-label="Kembali ke atas"
      title="Kembali ke atas"
      className="rp-no-print group"
      style={{
        position: 'fixed',
        right: '24px',
        bottom: '96px',
        zIndex: 45,
        width: '48px',
        height: '48px',
        borderRadius: '9999px',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        backgroundColor: 'rgba(11, 14, 15, 0.86)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        color: '#ffffff',
        display: 'grid',
        placeItems: 'center',
        cursor: 'pointer',
        boxShadow: '0 12px 32px -10px rgba(0, 0, 0, 0.8)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(12px)',
        pointerEvents: visible ? 'auto' : 'none',
        transition: prefersReduced
          ? 'none'
          : 'opacity 0.3s ease, transform 0.3s ease, border-color 0.25s ease, box-shadow 0.25s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(62, 224, 161, 0.55)';
        e.currentTarget.style.boxShadow = '0 0 28px -8px rgba(62, 224, 161, 0.55)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
        e.currentTarget.style.boxShadow = '0 12px 32px -10px rgba(0, 0, 0, 0.8)';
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
          stroke="rgba(62, 224, 161, 0.65)"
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
          stroke="#3ee0a1"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
