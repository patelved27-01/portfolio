import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface CinematicIntroProps {
  onComplete: () => void;
}

const INTRO_LINES = [
  { text: 'Not just another developer.', enter: 1.2, hold: 0.68, exit: 0.8, flicker: true },
  { text: 'Building systems that think.', enter: 1.2, hold: 0.68, exit: 0.8, flicker: true },
  { text: 'Engineering what\'s next.', enter: 1.2, hold: 0.72, exit: 0.8, flicker: true },
  { text: 'Ved Patel.', enter: 1.4, hold: 0.95, exit: 1.0, flicker: false },
];

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const noiseRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const lightStreakRef = useRef<HTMLDivElement>(null);
  const lightGlowRef = useRef<HTMLDivElement>(null);
  const backgroundPulseRef = useRef<HTMLDivElement>(null);
  const vignetteRef = useRef<HTMLDivElement>(null);
  const textGroupRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!rootRef.current) {
      return;
    }

    const context = gsap.context(() => {
      gsap.set(rootRef.current, { opacity: 1 });
      gsap.set(noiseRef.current, { opacity: 0.045 });
      gsap.set(videoRef.current, { opacity: 0, scale: 1.08 });
      gsap.set(lightStreakRef.current, { opacity: 0, scaleX: 0, transformOrigin: 'center center' });
      gsap.set(lightGlowRef.current, { opacity: 0, scale: 0.86 });
      gsap.set(backgroundPulseRef.current, { opacity: 0.08, scale: 1.05 });
      gsap.set(vignetteRef.current, { opacity: 0.78 });
      gsap.set(textGroupRef.current, { opacity: 1, scale: 1 });
      gsap.set(textRef.current, { opacity: 0, y: 30 });

      if (textRef.current) {
        textRef.current.textContent = '';
      }

      gsap.to(backgroundPulseRef.current, {
        opacity: 0.15,
        scale: 1,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(noiseRef.current, {
        opacity: 0.06,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      const tl = gsap.timeline({ defaults: { overwrite: 'auto' } });

      // Stage 1: darkness / anticipation.
      tl.to({}, { duration: 1.5 });

      // Stage 2: BMW-like light emergence.
      tl.to(lightStreakRef.current, {
        opacity: 1,
        scaleX: 1.2,
        duration: 1.2,
        ease: 'power3.out',
      }, 1.5);
      tl.to(lightGlowRef.current, {
        opacity: 0.48,
        scale: 1,
        duration: 1.2,
        ease: 'power3.out',
      }, 1.58);

      // Stage 3: environment reveal.
      tl.to(videoRef.current, {
        opacity: 0.2,
        scale: 1,
        duration: 1.4,
        ease: 'power2.out',
      }, 1.9);
      tl.to(vignetteRef.current, {
        opacity: 0.62,
        duration: 1.4,
        ease: 'power2.out',
      }, 1.9);

      INTRO_LINES.forEach((line) => {
        tl.call(() => {
          if (textRef.current) {
            textRef.current.textContent = line.text;
          }
        });

        tl.fromTo(
          textRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: line.enter,
            ease: 'power2.out',
          },
        );

        if (line.flicker) {
          tl.to(textRef.current, {
            opacity: 0.86,
            duration: 0.12,
            repeat: 1,
            yoyo: true,
            ease: 'none',
          }, '>-0.35');
        }

        tl.to({}, { duration: line.hold });

        tl.to(textRef.current, {
          opacity: 0,
          y: -20,
          duration: line.exit,
          ease: 'power2.inOut',
        });
      });

      // Stage 4 to hero: controlled handoff.
      tl.to(textGroupRef.current, {
        scale: 0.95,
        opacity: 0.18,
        duration: 0.9,
        ease: 'power2.inOut',
      });
      tl.to(videoRef.current, {
        opacity: 0.35,
        duration: 0.9,
        ease: 'power2.out',
      }, '<');
      tl.to(lightStreakRef.current, {
        opacity: 0.28,
        duration: 0.9,
        ease: 'power2.out',
      }, '<');
      tl.to(rootRef.current, {
        opacity: 0,
        duration: 0.72,
        ease: 'power2.inOut',
      }, '>-0.1');
      tl.call(onComplete);
    }, rootRef);

    return () => {
      context.revert();
    };
  }, [onComplete]);

  return (
    <div ref={rootRef} className="fixed inset-0 z-[120] overflow-hidden bg-black">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="https://cdn.coverr.co/videos/coverr-driving-through-a-tunnel-1579/1080p.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/78" />
      <div
        ref={backgroundPulseRef}
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(110,150,190,0.12),transparent_56%)]"
      />
      <div
        ref={vignetteRef}
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_26%,rgba(0,0,0,0.88)_100%)]"
      />
      <div
        ref={noiseRef}
        className="absolute inset-0 [background-size:3px_3px] [background-image:linear-gradient(rgba(255,255,255,0.24)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.24)_1px,transparent_1px)]"
      />

      <div className="pointer-events-none absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 px-10">
        <div
          ref={lightStreakRef}
          className="mx-auto h-px max-w-5xl origin-center bg-gradient-to-r from-transparent via-white/85 to-transparent"
        />
      </div>
      <div
        ref={lightGlowRef}
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(135,206,255,0.2),transparent_42%)]"
      />

      <div ref={textGroupRef} className="relative z-20 flex h-full items-center justify-center px-6 text-center">
        <div className="relative h-[8.5rem] w-full max-w-5xl md:h-[10rem]">
          <p
            ref={textRef}
            className="absolute inset-0 flex items-center justify-center font-space-grotesk text-3xl font-medium tracking-[0.01em] text-white/94 sm:text-4xl md:text-6xl"
          />
        </div>
      </div>
    </div>
  );
};
