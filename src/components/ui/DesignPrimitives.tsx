import { ReactNode } from 'react';
import { motion } from 'motion/react';
import {
  EDITORIAL_EASE,
  motionVariants,
  staggerContainer,
  viewportConfig,
} from '../../lib/motion';

type RevealPreset = 'fade-up' | 'fade-in' | 'text-reveal' | 'image-reveal' | 'scale-in';

interface RevealProps {
  children: ReactNode;
  preset?: RevealPreset;
  delay?: number;
  className?: string;
  inView?: boolean;
}

export function Reveal({
  children,
  preset = 'fade-up',
  delay = 0,
  className = '',
  inView = true,
}: RevealProps) {
  const variant = motionVariants[preset];
  const content = (
    <motion.div
      variants={variant}
      initial="hidden"
      {...(inView
        ? { whileInView: 'visible', viewport: viewportConfig }
        : { animate: 'visible' })}
      transition={delay > 0 ? { delay, ease: EDITORIAL_EASE } : undefined}
      className={className}
    >
      {children}
    </motion.div>
  );

  if (preset === 'text-reveal' || preset === 'image-reveal') {
    return <div className="overflow-hidden">{content}</div>;
  }

  return content;
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  inView?: boolean;
}

export function StaggerGroup({
  children,
  className = '',
  inView = true,
}: StaggerGroupProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      {...(inView
        ? { whileInView: 'visible', viewport: viewportConfig }
        : { animate: 'visible' })}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface EditorialCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function EditorialCard({
  children,
  className = '',
  onClick,
}: EditorialCardProps) {
  return (
    <div
      onClick={onClick}
      className={`editorial-surface relative p-6 sm:p-8 ${className}`}
    >
      {children}
    </div>
  );
}

interface SectionHeadingProps {
  kicker: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  kicker,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div
      className={`space-y-4 ${
        isCentered ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl'
      }`}
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-lavender/90 font-medium">
        {kicker}
      </p>
      <h2 className="font-serif font-light text-3xl sm:text-4xl md:text-5xl tracking-tight text-ivory leading-[1.12]">
        {title}
      </h2>
      <div
        className={`${
          isCentered ? 'hairline-gradient-center w-24 mx-auto' : 'hairline-gradient w-20'
        }`}
        aria-hidden="true"
      />
      {description && (
        <p className="text-muted text-sm md:text-base leading-relaxed font-light">
          {description}
        </p>
      )}
    </div>
  );
}
