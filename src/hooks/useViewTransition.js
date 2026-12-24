'use client';

import gsap from '@/libs/gsap';
import { useRouter } from 'next/navigation';
import { useCallback, useRef } from 'react';

const STRIP_COUNT = 12;
const OVERLAY_ID = 'page-transition-overlay';

const removeOverlay = () => {
  const el = document.getElementById(OVERLAY_ID);
  if (el) el.remove();
};

const createStrips = () => {
  removeOverlay();

  const overlay = document.createElement('div');
  overlay.id = OVERLAY_ID;
  overlay.style.cssText = `
    position: fixed;
    inset: 0;
    z-index: 40;
    pointer-events: none;
    display: flex;
  `;

  for (let i = 0; i < STRIP_COUNT; i++) {
    const strip = document.createElement('div');
    strip.style.cssText = `
      flex: 1;
      height: 100%;
      background-color: #010101;
      will-change: transform;
    `;
    overlay.appendChild(strip);
  }

  document.body.appendChild(overlay);
  return overlay;
};

const useViewTransition = () => {
  const router = useRouter();
  const isAnimatingRef = useRef(false);

  const navigateTo = useCallback(
    (href) => {
      if (typeof window === 'undefined' || isAnimatingRef.current || !href) return;
      isAnimatingRef.current = true;

      const overlay = createStrips();
      const strips = Array.from(overlay.children);

      gsap.killTweensOf(strips);

      // 1. Neeche se upar cover (bottom -> top)
      gsap.set(strips, {
        scaleY: 0,
        transformOrigin: 'bottom center',
      });

      gsap.to(strips, {
        scaleY: 1,
        duration: 0.58,
        ease: 'power3.inOut',
        stagger:{
            each:0.06,
            from:"edges"
        },
        onComplete: () => {
          router.push(href);

          // 2. Exit: origin ko top pe lock karke upar se collapse
          gsap.set(strips, {
            transformOrigin: 'top center',
          });

          gsap.to(strips, {
            scaleY: 0,
            duration: 0.7,
            ease: 'power3.inOut',
            delay: 0,
             stagger:{
            each:0.06,
            from:"edges"
        },
            onComplete: () => {
              gsap.killTweensOf(strips);
              removeOverlay();
              isAnimatingRef.current = false;
            },
          });
        },
      });
    },
    [router]
  );

  return { navigateTo };
};

export default useViewTransition;