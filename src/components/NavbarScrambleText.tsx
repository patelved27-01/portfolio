import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import {
  DEFAULT_SCRAMBLE_CHARS,
  createLockPoints,
  resetNodes,
  runScrambleFrame,
  randomChar,
} from '../utils/scrambleText';

interface NavbarScrambleTextProps {
  text: string;
  className?: string;
  duration?: number;
  scrambleChars?: string;
}

export const NavbarScrambleText: React.FC<NavbarScrambleTextProps> = ({
  text,
  className,
  duration = 0.68,
  scrambleChars = DEFAULT_SCRAMBLE_CHARS,
}) => {
  const charRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const lockPoints = useMemo(() => createLockPoints(text, { start: 0.35, spread: 0.5 }), [text]);

  const killTimeline = useCallback(() => {
    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }
  }, []);

  const setClean = useCallback(() => {
    resetNodes(charRefs.current, text);
  }, [text]);

  const runHover = useCallback(() => {
    killTimeline();

    const locked = text.split('').map((char) => char === ' ');
    const lastSwitch = text.split('').map(() => 0);
    const state = { progress: 0 };

    const timeline = gsap.timeline({ defaults: { overwrite: 'auto' } });
    timeline.to(state, {
      progress: 1,
      duration,
      ease: 'power2.out',
      onUpdate: () => {
        runScrambleFrame({
          nodes: charRefs.current,
          text,
          progress: state.progress,
          lockPoints,
          locked,
          lastSwitch,
          now: performance.now(),
          chars: scrambleChars,
          switchMinMs: 14,
          switchMaxMs: 40,
          glitch: true,
        });
      },
    });

    timeline.eventCallback('onComplete', setClean);
    timelineRef.current = timeline;
  }, [duration, killTimeline, lockPoints, scrambleChars, setClean, text]);

  const runLeaveResolve = useCallback(() => {
    killTimeline();

    const timeline = gsap.timeline({ defaults: { overwrite: 'auto' } });
    const chars = text.split('');
    let order = 0;

    chars.forEach((char, index) => {
      if (char === ' ') {
        return;
      }

      const node = charRefs.current[index];
      if (!node) {
        return;
      }

      const at = order * 0.015;
      order += 1;

      timeline.call(() => {
        node.textContent = randomChar(scrambleChars);
        node.style.opacity = '0.82';
      }, [], at);

      timeline.call(() => {
        node.textContent = char;
        node.style.opacity = '1';
        node.style.transform = 'translate3d(0, 0, 0)';
      }, [], at + 0.09);
    });

    timeline.eventCallback('onComplete', setClean);
    timelineRef.current = timeline;
  }, [killTimeline, scrambleChars, setClean, text]);

  useEffect(() => {
    setClean();
  }, [setClean]);

  useEffect(() => {
    return () => {
      killTimeline();
    };
  }, [killTimeline]);

  return (
    <span
      className={`${className ?? ''} inline-block whitespace-pre`}
      onMouseEnter={runHover}
      onMouseLeave={runLeaveResolve}
      onFocus={runHover}
      onBlur={runLeaveResolve}
      aria-label={text}
      role="text"
    >
      {text.split('').map((char, index) => (
        <span
          key={`${char}-${index}`}
          ref={(el) => {
            charRefs.current[index] = el;
          }}
          className="inline-block will-change-[transform,opacity]"
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
};
