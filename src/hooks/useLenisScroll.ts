import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export interface UseLenisScrollOptions {
  /** Nonaktifkan smooth scroll secara manual */
  disabled?: boolean;
  /** Durasi easing Lenis dalam detik (default: 1.05) */
  duration?: number;
}

/**
 * Menginisialisasi Lenis smooth scroll, menyinkronkannya dengan GSAP ScrollTrigger,
 * dan otomatis mereset posisi scroll + me-refresh ScrollTrigger setiap kali rute berubah.
 */
export function useLenisScroll(options: UseLenisScrollOptions = {}): void {
  const { disabled = false, duration = 1.05 } = options;
  const prefersReduced = useReducedMotion();
  const location = useLocation();
  const lenisRef = useRef<Lenis | null>(null);

  // 1. Inisialisasi Lenis + sinkronisasi GSAP ticker
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const refreshAll = () => {
      lenisRef.current?.resize();
      ScrollTrigger.refresh();
    };
    window.addEventListener('load', refreshAll);
    document.fonts?.ready.then(refreshAll);

    if (disabled || prefersReduced) {
      lenisRef.current = null;
      refreshAll();
      return () => {
        window.removeEventListener('load', refreshAll);
      };
    }

    // Pastikan CSS scroll-behavior: smooth tidak bentrok dengan Lenis
    const prevScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';

    const lenis = new Lenis({
      duration,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onScrollTop = () => {
      lenis.scrollTo(0, { duration: 1.0 });
    };
    window.addEventListener('respin:scroll-top', onScrollTop);

    return () => {
      document.documentElement.style.scrollBehavior = prevScrollBehavior;
      window.removeEventListener('load', refreshAll);
      window.removeEventListener('respin:scroll-top', onScrollTop);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [disabled, duration, prefersReduced]);

  // 2. Reset scroll + recalculate Lenis & ScrollTrigger setiap kali pindah halaman (SPA route change)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Pastikan body tidak terkunci overflow: hidden saat pindah rute
    document.body.style.overflow = '';

    const lenis = lenisRef.current;

    if (location.hash) {
      const targetId = location.hash.slice(1);
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          if (lenis) {
            lenis.resize();
            lenis.scrollTo(el, { offset: -88, immediate: prefersReduced });
          } else {
            el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
          }
        }
        ScrollTrigger.refresh();
      });
    } else {
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
        lenis.resize();
      } else {
        window.scrollTo(0, 0);
      }

      // Refresh setelah DOM halaman baru selesai layout
      const rafId = requestAnimationFrame(() => {
        lenisRef.current?.resize();
        ScrollTrigger.refresh();
      });
      const timerId = window.setTimeout(() => {
        lenisRef.current?.resize();
        ScrollTrigger.refresh();
      }, 250);

      return () => {
        cancelAnimationFrame(rafId);
        window.clearTimeout(timerId);
      };
    }
  }, [location.pathname, location.hash, prefersReduced]);
}
