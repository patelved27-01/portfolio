import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';

const DEFAULT_CHARACTER_POOL = 'XYZ01@#*&ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

interface ScrambleTextProps {
  text: string;
  className?: string;
  duration?: number;
  resolveStagger?: number;
  scrambleChars?: string;
}

export const ScrambleText: React.FC<ScrambleTextProps> = ({
  text,
  className,
  duration = 0.95,
  resolveStagger = 0.04,
  scrambleChars = DEFAULT_CHARACTER_POOL,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const charRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const lockedRef = useRef<boolean[]>([]);

  const letters = useMemo(() => text.split(''), [text]);

  const getRandomCharacter = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * scrambleChars.length);
    return scrambleChars[randomIndex];
  }, [scrambleChars]);

  const setOriginalText = useCallback(() => {
    letters.forEach((letter, index) => {
      const node = charRefs.current[index];
      if (!node) {
        return;
      }

      node.textContent = letter === ' ' ? '\u00A0' : letter;
      gsap.set(node, { opacity: 1, x: 0, y: 0, clearProps: 'fontWeight,filter' });
    });

    lockedRef.current = letters.map(() => true);
  }, [letters]);

  const killTimeline = useCallback(() => {
    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }
  }, []);

  const applyGlitchStyle = useCallback((node: HTMLSpanElement) => {
    const weights = [480, 520, 560, 620, 700];
    gsap.set(node, {
      opacity: gsap.utils.random(0.68, 0.98),
      x: gsap.utils.random(-0.8, 0.8),
      y: gsap.utils.random(-0.6, 0.6),
      fontWeight: weights[Math.floor(Math.random() * weights.length)],
      filter: 'saturate(1.15)',
    });
  }, []);

  const lockCharacter = useCallback(
    (index: number) => {
      const letter = letters[index];
      const node = charRefs.current[index];
      if (!node || letter === ' ') {
        return;
      }

      lockedRef.current[index] = true;
      node.textContent = letter;

      gsap.to(node, {
        x: 0,
        y: 0,
        opacity: 1,
        fontWeight: 520,
        duration: 0.22,
        ease: 'power2.out',
        clearProps: 'fontWeight',
      });
    },
    [letters],
  );

  const runScramble = useCallback(() => {
    killTimeline();

    lockedRef.current = letters.map((letter) => letter === ' ');

    const nonSpaceCount = letters.filter((letter) => letter !== ' ').length;
    if (nonSpaceCount === 0) {
      return;
    }

    const tl = gsap.timeline({ defaults: { overwrite: 'auto' } });

    const state = { progress: 0 };
    const lastSwitchTimes = letters.map(() => 0);

    const lockBase = 0.42;
    const lockRange = 0.5;
    const lockStep = nonSpaceCount > 1 ? lockRange / (nonSpaceCount - 1) : 0;
    let lockOrder = 0;
    const lockPoints = letters.map((letter) => {
      if (letter === ' ') {
        return 0;
      }

      const point = Math.min(0.96, lockBase + lockOrder * lockStep);
      lockOrder += 1;
      return point;
    });

    tl.to(state, {
      progress: 1,
      duration,
      ease: 'power2.out',
      onUpdate: () => {
        const now = performance.now();

        letters.forEach((letter, index) => {
          if (letter === ' ' || lockedRef.current[index]) {
            return;
          }

          const node = charRefs.current[index];
          if (!node) {
            return;
          }

          const lockPoint = lockPoints[index];
          if (state.progress >= lockPoint) {
            lockCharacter(index);
            return;
          }

          const charProgress = Math.min(state.progress / Math.max(lockPoint, 0.001), 1);
          const switchInterval = gsap.utils.interpolate(16, 58, charProgress);

          if (now - lastSwitchTimes[index] >= switchInterval) {
            lastSwitchTimes[index] = now;
            node.textContent = getRandomCharacter();
            applyGlitchStyle(node);
          }
        });
      },
    });

    tl.eventCallback('onComplete', setOriginalText);
    timelineRef.current = tl;
  }, [applyGlitchStyle, duration, getRandomCharacter, killTimeline, letters, lockCharacter, setOriginalText]);

  const runSmoothResolve = useCallback(() => {
    killTimeline();

    const tl = gsap.timeline({ defaults: { overwrite: 'auto' } });
    let unresolvedIndex = 0;

    letters.forEach((letter, index) => {
      if (letter === ' ' || lockedRef.current[index]) {
        return;
      }

      const node = charRefs.current[index];
      if (!node) {
        return;
      }

      const at = unresolvedIndex * resolveStagger;
      unresolvedIndex += 1;

      tl.to(
        node,
        {
          opacity: 0.84,
          duration: 0.09,
          ease: 'power1.out',
          onStart: () => {
            node.textContent = getRandomCharacter();
            applyGlitchStyle(node);
          },
        },
        at,
      );

      tl.call(() => lockCharacter(index), [], at + 0.23);
    });

    if (unresolvedIndex === 0) {
      setOriginalText();
      return;
    }

    tl.eventCallback('onComplete', setOriginalText);

    timelineRef.current = tl;
  }, [applyGlitchStyle, getRandomCharacter, killTimeline, letters, lockCharacter, resolveStagger, setOriginalText]);

  useEffect(() => {
    setOriginalText();
  }, [setOriginalText]);

  useEffect(() => {
    return () => {
      killTimeline();
    };
  }, [killTimeline]);

  return (
    <span
      className={`${className ?? ''} inline-block whitespace-pre transition-[filter] duration-300 ${
        isHovered ? 'drop-shadow-[0_0_14px_rgba(0,212,255,0.24)]' : ''
      }`}
      onMouseEnter={() => {
        setIsHovered(true);
        runScramble();
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        runSmoothResolve();
      }}
      onFocus={() => {
        setIsHovered(true);
        runScramble();
      }}
      onBlur={() => {
        setIsHovered(false);
        runSmoothResolve();
      }}
      aria-label={text}
      role="text"
    >
      {letters.map((letter, index) => (
        <span
          key={`${letter}-${index}`}
          ref={(el) => {
            charRefs.current[index] = el;
          }}
          className="inline-block will-change-[opacity]"
        >
          {letter === ' ' ? '\u00A0' : letter}
        </span>
      ))}
    </span>
  );
};

export const AdvancedScrambleText = ScrambleText;
