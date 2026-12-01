import React from 'react';
import { useLenisScroll } from '../../hooks/useLenisScroll';
import type { SmoothScrollProviderProps } from './types';

/**
 * Provider smooth scroll berbasis Lenis yang tersinkronisasi dengan GSAP ScrollTrigger.
 * Otomatis nonaktif jika pengguna mengaktifkan prefers-reduced-motion.
 */
export function SmoothScrollProvider({
  children,
  disabled = false,
  duration = 1.05,
}: SmoothScrollProviderProps) {
  useLenisScroll({ disabled, duration });
  return <>{children}</>;
}
