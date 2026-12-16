import { motion, useReducedMotion } from 'motion/react';
import { EDITORIAL_EASE } from '../../lib/motion';

interface SectionDividerProps {
  className?: string;
}

export default function SectionDivider({ className = '' }: SectionDividerProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={`divider-glow ${className}`} aria-hidden="true" />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
      style={{ transformOrigin: 'left' }}
      className={`divider-glow ${className}`}
    />
  );
}
