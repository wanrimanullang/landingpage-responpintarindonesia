import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { RevealProps, RevealVariant } from './types';

gsap.registerPlugin(ScrollTrigger);

function getVariantVars(
  variant: RevealVariant,
  distance: number
): { from: gsap.TweenVars; to: gsap.TweenVars } {
  switch (variant) {
    case 'fade':
      return {
        from: { opacity: 0 },
        to: { opacity: 1 },
      };
    case 'slide-down':
      return {
        from: { opacity: 0, y: -distance },
        to: { opacity: 1, y: 0 },
      };
    case 'slide-left':
      return {
        from: { opacity: 0, x: distance },
        to: { opacity: 1, x: 0 },
      };
    case 'slide-right':
      return {
        from: { opacity: 0, x: -distance },
        to: { opacity: 1, x: 0 },
      };
    case 'scale-in':
      return {
        from: { opacity: 0, scale: 0.9 },
        to: { opacity: 1, scale: 1 },
      };
    case 'unfold':
      return {
        from: { opacity: 0, scaleX: 0.92, clipPath: 'inset(0% 100% 0% 0%)' },
        to: { opacity: 1, scaleX: 1, clipPath: 'inset(0% 0% 0% 0%)' },
      };
    case 'unfold-y':
      return {
        from: { opacity: 0, scaleY: 0.92, clipPath: 'inset(100% 0% 0% 0%)' },
        to: { opacity: 1, scaleY: 1, clipPath: 'inset(0% 0% 0% 0%)' },
      };
    case 'slide-up':
    default:
      return {
        from: { opacity: 0, y: distance },
        to: { opacity: 1, y: 0 },
      };
  }
}

/**
 * Efek 1: Scroll Reveal (Fade / Slide / Scale / Unfold).
 * - Hanya menganimasikan transform, opacity, dan clip-path (60fps, tanpa layout thrashing).
 * - Konten tetap terlihat bila JS gagal atau prefers-reduced-motion aktif.
 * - Jika stagger > 0, otomatis menganimasikan [data-reveal-item] atau direct children.
 */
export function Reveal({
  children,
  variant = 'slide-up',
  duration = 0.7,
  delay = 0,
  distance = 36,
  threshold = 0.2,
  once = true,
  stagger = 0,
  disabled = false,
  className = '',
}: RevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el || disabled || prefersReduced) return;

    const clampedThreshold = Math.min(0.95, Math.max(0.05, threshold));
    const startPercent = Math.round((1 - clampedThreshold) * 100);

    const ctx = gsap.context(() => {
      const explicitItems = el.querySelectorAll('[data-reveal-item]');
      const targets: Element | Element[] =
        stagger > 0
          ? explicitItems.length > 0
            ? Array.from(explicitItems)
            : Array.from(el.children)
          : el;

      if (Array.isArray(targets) && targets.length === 0) return;

      const { from, to } = getVariantVars(variant, distance);

      gsap.fromTo(targets, from, {
        ...to,
        duration,
        delay,
        stagger: stagger > 0 ? stagger : 0,
        ease: 'power3.out',
        clearProps: once ? 'transform,clipPath,willChange' : 'willChange',
        scrollTrigger: {
          trigger: el,
          start: `top ${startPercent}%`,
          once,
          toggleActions: once ? 'play none none none' : 'play none none reverse',
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [variant, duration, delay, distance, threshold, once, stagger, disabled, prefersReduced]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
