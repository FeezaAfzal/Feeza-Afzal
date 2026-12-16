import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';
import { EDITORIAL_EASE } from '../../lib/motion';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label, [data-cursor="interactive"]';

type CursorMode = 'default' | 'interactive' | 'view' | 'open';

export default function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState<CursorMode>('default');
  const [isPressed, setIsPressed] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const smoothX = useSpring(cursorX, { stiffness: 320, damping: 34, mass: 0.45 });
  const smoothY = useSpring(cursorY, { stiffness: 320, damping: 34, mass: 0.45 });

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }

    const finePointerMedia = window.matchMedia('(pointer: fine) and (hover: hover)');
    const desktopMedia = window.matchMedia('(min-width: 1024px)');

    const checkCapability = () => {
      setEnabled(finePointerMedia.matches && desktopMedia.matches);
    };

    checkCapability();
    finePointerMedia.addEventListener('change', checkCapability);
    desktopMedia.addEventListener('change', checkCapability);

    return () => {
      finePointerMedia.removeEventListener('change', checkCapability);
      desktopMedia.removeEventListener('change', checkCapability);
    };
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-cursor="suppress"]')) {
        if (target.closest(INTERACTIVE_SELECTOR)) {
          setCursorMode('interactive');
        } else {
          setCursorMode('default');
        }
      } else if (target?.closest('[data-cursor="view"]')) {
        setCursorMode('view');
      } else if (target?.closest('[data-cursor="open"]')) {
        setCursorMode('open');
      } else if (target?.closest(INTERACTIVE_SELECTOR)) {
        setCursorMode('interactive');
      } else {
        setCursorMode('default');
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      setIsPressed(true);
    };

    const handlePointerUp = () => {
      setIsPressed(false);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      setCursorMode('default');
      setIsPressed(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled) return null;

  const isLabelMode = cursorMode === 'view' || cursorMode === 'open';
  const dotScale = isPressed
    ? 0.85
    : cursorMode === 'interactive'
      ? 1.4
      : 1;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[120] overflow-hidden select-none"
    >
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{ opacity: isVisible ? 1 : 0 }}
        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
        className="relative flex items-center justify-center"
      >
        {/* Minimal Default / Interactive Ring */}
        <motion.div
          animate={{
            opacity: isLabelMode ? 0 : 1,
            scale: isLabelMode ? 0.6 : dotScale,
          }}
          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          className={`h-7 w-7 rounded-full border transition-colors duration-300 flex items-center justify-center ${
            cursorMode === 'interactive'
              ? 'border-champagne/85 bg-gold/10 shadow-[0_0_14px_rgba(167,139,250,0.28)]'
              : 'border-gold/50 bg-transparent'
          }`}
        >
          <span
            className={`h-1 w-1 rounded-full transition-colors duration-300 ${
              cursorMode === 'interactive' ? 'bg-champagne' : 'bg-gold/75'
            }`}
          />
        </motion.div>

        {/* Refined 56px Semi-Transparent Dark View / Open Bubble */}
        <motion.div
          initial={false}
          animate={{
            opacity: isLabelMode ? 1 : 0,
            scale: isLabelMode ? (isPressed ? 0.92 : 1) : 0.72,
          }}
          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          className="absolute h-14 w-14 rounded-full bg-[#07060E]/75 backdrop-blur-md border border-ivory/25 shadow-[0_10px_28px_rgba(3,2,10,0.6)] flex items-center justify-center"
        >
          <span className="font-sans text-[11px] font-medium tracking-[0.04em] text-ivory">
            {cursorMode === 'open' ? 'Open' : 'View'}
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}
