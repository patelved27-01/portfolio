import React, { useCallback, useEffect, useRef, useState } from 'react';

const CHARACTER_POOL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';

interface ShuffleTextProps {
  text: string;
  className?: string;
  durationMs?: number;
}

export const ShuffleText: React.FC<ShuffleTextProps> = ({
  text,
  className,
  durationMs = 700,
}) => {
  const [displayText, setDisplayText] = useState(text);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const isAnimatingRef = useRef(false);
  const [isHovered, setIsHovered] = useState(false);

  const stopAnimation = useCallback((restoreOriginal = true) => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    isAnimatingRef.current = false;
    startTimeRef.current = null;

    if (restoreOriginal) {
      setDisplayText(text);
    }
  }, [text]);

  const getRandomCharacter = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * CHARACTER_POOL.length);
    return CHARACTER_POOL[randomIndex];
  }, []);

  const scrambleFrame = useCallback((timestamp: number) => {
    if (!isAnimatingRef.current) {
      return;
    }

    if (startTimeRef.current === null) {
      startTimeRef.current = timestamp;
    }

    const elapsed = timestamp - startTimeRef.current;
    const progress = Math.min(elapsed / durationMs, 1);
    const revealCount = Math.floor(text.length * progress);

    const scrambled = text
      .split('')
      .map((char, index) => {
        if (char === ' ') {
          return ' ';
        }

        if (index < revealCount) {
          return char;
        }

        return getRandomCharacter();
      })
      .join('');

    setDisplayText(scrambled);

    if (progress < 1) {
      rafRef.current = requestAnimationFrame(scrambleFrame);
      return;
    }

    stopAnimation(true);
  }, [durationMs, getRandomCharacter, stopAnimation, text]);

  const startAnimation = useCallback(() => {
    stopAnimation(true);
    isAnimatingRef.current = true;
    rafRef.current = requestAnimationFrame(scrambleFrame);
  }, [scrambleFrame, stopAnimation]);

  useEffect(() => {
    setDisplayText(text);
  }, [text]);

  useEffect(() => {
    return () => {
      stopAnimation(false);
    };
  }, [stopAnimation]);

  return (
    <span
      className={`${className ?? ''} inline-block transition-shadow duration-300 ${
        isHovered ? 'drop-shadow-[0_0_12px_rgba(0,212,255,0.34)]' : ''
      }`}
      onMouseEnter={() => {
        setIsHovered(true);
        startAnimation();
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        stopAnimation(true);
      }}
      onFocus={() => {
        setIsHovered(true);
        startAnimation();
      }}
      onBlur={() => {
        setIsHovered(false);
        stopAnimation(true);
      }}
      aria-label={text}
      role="text"
      tabIndex={0}
    >
      {displayText}
    </span>
  );
};
