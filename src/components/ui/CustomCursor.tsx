import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label, [data-cursor="interactive"]';

export default function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState<'default' | 'interactive' | 'view'>('default');
  const [isPressed, setIsPressed] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const smoothX = useSpring(cursorX, { stiffness: 450, damping: 34, mass: 0.4 });
  const smoothY = useSpring(cursorY, { stiffness: 450, damping: 34, mass: 0.4 });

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
      if (target?.closest('[data-cursor="view"]')) {
        setCursorMode('view');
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

  const scale = isPressed
    ? 0.85
    : cursorMode === 'view'
      ? 2.25
      : cursorMode === 'interactive'
        ? 1.55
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
        animate={{
          opacity: isVisible ? 1 : 0,
          scale,
        }}
        transition={{
          opacity: { duration: 0.18 },
          scale: { type: 'spring', stiffness: 360, damping: 26 },
        }}
        className={`h-7 w-7 rounded-full border transition-colors duration-200 flex items-center justify-center ${
          cursorMode === 'view'
            ? 'border-champagne/90 bg-midnight/85 backdrop-blur-md shadow-[0_0_24px_rgba(167,139,250,0.45)]'
            : cursorMode === 'interactive'
              ? 'border-champagne bg-gold/12 shadow-[0_0_18px_rgba(167,139,250,0.34)]'
              : 'border-gold/55 bg-transparent'
        }`}
      >
        {cursorMode === 'view' ? (
          <span className="font-mono text-[4.5px] font-bold uppercase tracking-[0.18em] text-ivory">
            View
          </span>
        ) : (
          <span
            className={`h-1 w-1 rounded-full transition-colors duration-200 ${
              cursorMode === 'interactive' ? 'bg-champagne' : 'bg-gold/75'
            }`}
          />
        )}
      </motion.div>
    </div>
  );
}
