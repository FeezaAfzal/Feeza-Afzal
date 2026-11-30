import { ReactNode, useEffect, useRef, useState, MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  maxOffset?: number;
  className?: string;
}

export default function Magnetic({
  children,
  strength = 0.2,
  maxOffset = 5,
  className = 'inline-block',
}: MagneticProps) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [canMagnetize, setCanMagnetize] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springX = useSpring(rawX, { stiffness: 320, damping: 24, mass: 0.35 });
  const springY = useSpring(rawY, { stiffness: 320, damping: 24, mass: 0.35 });

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') {
      setCanMagnetize(false);
      return;
    }

    const media = window.matchMedia('(pointer: fine) and (hover: hover) and (min-width: 1024px)');
    const update = () => setCanMagnetize(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [shouldReduceMotion]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!canMagnetize || !ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;

    rawX.set(Math.max(-maxOffset, Math.min(maxOffset, offsetX)));
    rawY.set(Math.max(-maxOffset, Math.min(maxOffset, offsetY)));
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  if (!canMagnetize) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
