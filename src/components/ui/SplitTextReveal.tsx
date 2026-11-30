import { motion, useReducedMotion } from 'motion/react';
import { EDITORIAL_EASE } from '../../lib/motion';

export interface SplitTextSegment {
  text: string;
  className?: string;
}

interface SplitTextRevealProps {
  segments: SplitTextSegment[];
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  delay?: number;
  stagger?: number;
  inView?: boolean;
  trigger?: boolean;
}

export default function SplitTextReveal({
  segments,
  className = '',
  as = 'h1',
  delay = 0.05,
  stagger = 0.045,
  inView = false,
  trigger = true,
}: SplitTextRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const Tag = as;

  let wordIndex = 0;

  return (
    <Tag className={className}>
      {segments.map((segment, segIdx) => {
        const words = segment.text.split(/(\s+)/);
        return words.map((part, partIdx) => {
          if (/^\s+$/.test(part)) {
            return <span key={`ws-${segIdx}-${partIdx}`}>{part}</span>;
          }
          if (!part) return null;

          const currentIdx = wordIndex++;
          const wordDelay = delay + currentIdx * stagger;

          if (shouldReduceMotion) {
            return (
              <span
                key={`w-${segIdx}-${partIdx}`}
                className={`inline-block ${segment.className ?? ''}`}
              >
                {part}
              </span>
            );
          }

          return (
            <span
              key={`w-${segIdx}-${partIdx}`}
              className="inline-block overflow-hidden align-bottom pb-[0.22em] -mb-[0.22em] px-[0.1em] -mx-[0.1em]"
            >
              <motion.span
                initial={{ y: '115%', opacity: 0 }}
                {...(inView
                  ? {
                      whileInView: { y: '0%', opacity: 1 },
                      viewport: { once: true, amount: 0.2 },
                    }
                  : {
                      animate: trigger ? { y: '0%', opacity: 1 } : { y: '115%', opacity: 0 },
                    })}
                transition={{
                  delay: wordDelay,
                  duration: 0.62,
                  ease: EDITORIAL_EASE,
                }}
                className={`inline-block ${segment.className ?? ''}`}
              >
                {part}
              </motion.span>
            </span>
          );
        });
      })}
    </Tag>
  );
}
