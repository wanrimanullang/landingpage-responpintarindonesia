import type { ReactNode } from 'react';

export type RevealVariant =
  | 'fade'
  | 'slide-up'
  | 'slide-down'
  | 'slide-left'
  | 'slide-right'
  | 'scale-in'
  | 'unfold'
  | 'unfold-y';

export interface RevealProps {
  children: ReactNode;
  /** Varian efek muncul (default: 'slide-up') */
  variant?: RevealVariant;
  /** Durasi animasi dalam detik (default: 0.7) */
  duration?: number;
  /** Delay awal dalam detik (default: 0) */
  delay?: number;
  /** Jarak geser dalam px untuk varian slide-* (default: 36) */
  distance?: number;
  /** Persentase elemen masuk viewport sebelum trigger, 0-1 (default: 0.2 = 20% terlihat) */
  threshold?: number;
  /** Jalankan sekali saja (default: true) */
  once?: boolean;
  /** Jeda antar child [data-reveal-item] atau elemen anak langsung dalam detik (default: 0) */
  stagger?: number;
  /** Nonaktifkan animasi secara manual */
  disabled?: boolean;
  className?: string;
}

export interface SmoothScrollProviderProps {
  children: ReactNode;
  disabled?: boolean;
  duration?: number;
}
