import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

export const CursorGlow: React.FC = () => {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const springX = useSpring(mouseX, { damping: 28, stiffness: 180 });
  const springY = useSpring(mouseY, { damping: 28, stiffness: 180 });
  const [isInteractive, setIsInteractive] = useState(false);

  useEffect(() => {
    const updatePosition = (event: MouseEvent) => {
      mouseX.set(event.clientX - 120);
      mouseY.set(event.clientY - 120);
    };

    const updateInteraction = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const interactiveElement = target?.closest('[data-cursor="interactive"]');
      setIsInteractive(Boolean(interactiveElement));
    };

    window.addEventListener('mousemove', updatePosition);
    window.addEventListener('mouseover', updateInteraction);

    return () => {
      window.removeEventListener('mousemove', updatePosition);
      window.removeEventListener('mouseover', updateInteraction);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      <motion.div
        className="pointer-events-none fixed z-[5] hidden rounded-full bg-[radial-gradient(circle,rgba(0,212,255,0.12),rgba(176,38,255,0.08)_36%,transparent_70%)] blur-2xl lg:block"
        style={{ left: springX, top: springY }}
        animate={{
          width: isInteractive ? 250 : 190,
          height: isInteractive ? 250 : 190,
          opacity: isInteractive ? 0.72 : 0.55,
        }}
        transition={{ type: 'spring', stiffness: 160, damping: 24 }}
      />
      <motion.div
        className="pointer-events-none fixed z-[6] hidden rounded-full border border-white/20 bg-white/5 lg:block"
        style={{ left: springX, top: springY }}
        animate={{
          width: isInteractive ? 22 : 14,
          height: isInteractive ? 22 : 14,
          x: isInteractive ? 149 : 113,
          y: isInteractive ? 149 : 113,
          opacity: isInteractive ? 0.95 : 0.6,
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      />
    </>
  );
};