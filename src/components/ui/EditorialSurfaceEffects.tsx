import { useEffect } from 'react';
import { useReducedMotion } from 'motion/react';

const MAX_TILT_DEG = 6.5;
const MAX_TILT_WIDTH = 700;

export default function EditorialSurfaceEffects() {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') return;

    const pointerMedia = window.matchMedia('(pointer: fine) and (hover: hover)');
    const desktopMedia = window.matchMedia('(min-width: 1024px)');

    let activeCard: HTMLElement | null = null;
    let rafId: number | null = null;

    const resetCard = (card: HTMLElement | null) => {
      if (!card) return;
      card.style.setProperty('--spotlight-opacity', '0');
      card.style.transform = '';
    };

    const isEligible = () => pointerMedia.matches && desktopMedia.matches;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !isEligible()) {
        if (activeCard) {
          resetCard(activeCard);
          activeCard = null;
        }
        return;
      }

      const target = e.target as HTMLElement | null;
      const card = target ? (target.closest('.editorial-surface') as HTMLElement | null) : null;

      if (activeCard && activeCard !== card) {
        resetCard(activeCard);
      }

      activeCard = card;
      if (!card) return;

      const clientX = e.clientX;
      const clientY = e.clientY;

      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }

      rafId = window.requestAnimationFrame(() => {
        if (activeCard !== card) return;
        const rect = card.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;

        const x = clientX - rect.left;
        const y = clientY - rect.top;

        card.style.setProperty('--spotlight-x', `${x.toFixed(1)}px`);
        card.style.setProperty('--spotlight-y', `${y.toFixed(1)}px`);
        card.style.setProperty('--spotlight-opacity', '1');

        if (rect.width <= MAX_TILT_WIDTH) {
          const normX = (x / rect.width) - 0.5;
          const normY = (y / rect.height) - 0.5;
          const rotateY = Math.max(-MAX_TILT_DEG, Math.min(MAX_TILT_DEG, normX * (MAX_TILT_DEG * 2)));
          const rotateX = Math.max(-MAX_TILT_DEG, Math.min(MAX_TILT_DEG, -normY * (MAX_TILT_DEG * 2)));
          card.style.transform = `perspective(960px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
        } else {
          card.style.transform = '';
        }
      });
    };

    const handlePointerLeaveWindow = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      resetCard(activeCard);
      activeCard = null;
    };

    const handleMediaChange = () => {
      if (!isEligible()) {
        handlePointerLeaveWindow();
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handlePointerLeaveWindow);
    pointerMedia.addEventListener('change', handleMediaChange);
    desktopMedia.addEventListener('change', handleMediaChange);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      resetCard(activeCard);
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('mouseleave', handlePointerLeaveWindow);
      pointerMedia.removeEventListener('change', handleMediaChange);
      desktopMedia.removeEventListener('change', handleMediaChange);
    };
  }, [shouldReduceMotion]);

  return null;
}
