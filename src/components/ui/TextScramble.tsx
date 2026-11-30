import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

interface TextScrambleProps {
  text: string;
  active?: boolean;
  className?: string;
}

export default function TextScramble({
  text,
  active = false,
  className = '',
}: TextScrambleProps) {
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(text);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    setDisplay(text);
  }, [text]);

  useEffect(() => {
    if (!active || shouldReduceMotion) {
      setDisplay(text);
      return;
    }

    let frame = 0;
    const totalFrames = Math.max(10, text.length * 2.5);

    const step = () => {
      frame += 1;
      const revealCount = Math.floor((frame / totalFrames) * text.length);

      const scrambled = text
        .split('')
        .map((char, idx) => {
          if (char === ' ') return ' ';
          if (idx < revealCount) return char;
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join('');

      setDisplay(scrambled);

      if (frame < totalFrames) {
        frameRef.current = window.requestAnimationFrame(step);
      } else {
        setDisplay(text);
      }
    };

    frameRef.current = window.requestAnimationFrame(step);

    return () => {
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
      setDisplay(text);
    };
  }, [active, text, shouldReduceMotion]);

  return <span className={className}>{display}</span>;
}
