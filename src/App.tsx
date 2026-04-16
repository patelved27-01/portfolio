import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Hero,
  Navbar,
  StoryScroll,
  About,
  Skills,
  Projects,
  Resume,
  Contact,
  CinematicIntro,
  CursorGlow,
  SystemBackground,
} from './components';

gsap.registerPlugin(ScrollToPlugin, ScrollTrigger);

function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeSectionRef = useRef<string>('hero');
  const [hasIntroPlayed, setHasIntroPlayed] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const sectionOrder = useMemo(
    () => ['hero', 'story', 'about', 'skills', 'projects', 'resume', 'contact'],
    [],
  );

  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  const scrollToSection = useCallback((id: string) => {
    const element = document.getElementById(id);
    if (element) {
      gsap.to(window, {
        duration: 0.9,
        scrollTo: {
          y: element,
          offsetY: 0,
        },
        ease: 'power2.out',
      });
    }
  }, []);

  useEffect(() => {
    if (!hasIntroPlayed || !containerRef.current) {
      return;
    }

    const context = gsap.context(() => {
      const sentinels = gsap.utils.toArray<HTMLElement>('[data-section-sentinel]');
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

      sentinels.forEach((sentinel) => {
        const id = sentinel.id;
        ScrollTrigger.create({
          trigger: sentinel,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => {
            if (activeSectionRef.current !== id) {
              setActiveSection(id);
            }
          },
          onEnterBack: () => {
            if (activeSectionRef.current !== id) {
              setActiveSection(id);
            }
          },
        });
      });

      if (sentinels.length > 1) {
        ScrollTrigger.create({
          trigger: sentinels[0],
          start: 'top top',
          endTrigger: sentinels[sentinels.length - 1],
          end: 'bottom bottom',
          snap: {
            snapTo: 1 / (sentinels.length - 1),
            duration: { min: 0.12, max: 0.32 },
            delay: 0.04,
            ease: 'power2.inOut',
          },
        });
      }
    }, containerRef);

    return () => context.revert();
  }, [hasIntroPlayed]);

  useEffect(() => {
    const scrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';

    return () => {
      document.documentElement.style.scrollBehavior = scrollBehavior;
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = hasIntroPlayed ? 'auto' : 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [hasIntroPlayed]);

  const interfaceClassName = useMemo(() => {
    return `relative z-10 transition-opacity duration-700 ${hasIntroPlayed ? 'opacity-100' : 'opacity-0'}`;
  }, [hasIntroPlayed]);

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'hero':
        return <Hero scrollToSection={scrollToSection} isBootComplete={hasIntroPlayed} />;
      case 'story':
        return <StoryScroll />;
      case 'about':
        return <About />;
      case 'skills':
        return <Skills />;
      case 'projects':
        return <Projects />;
      case 'resume':
        return <Resume />;
      case 'contact':
        return <Contact />;
      default:
        return <Hero scrollToSection={scrollToSection} isBootComplete={hasIntroPlayed} />;
    }
  };

  return (
    <div ref={containerRef} className="relative min-h-screen bg-[#050505] text-gray-300 overflow-x-hidden">
      <SystemBackground />
      <CursorGlow />

      <div className="fixed inset-0 pointer-events-none z-[1] opacity-[0.12] mix-blend-screen bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_45%)]" />
      <div className="fixed inset-0 pointer-events-none z-[1] boot-noise opacity-[0.08]" />

      {!hasIntroPlayed && <CinematicIntro onComplete={() => setHasIntroPlayed(true)} />}

      <main className={interfaceClassName}>
        <Navbar scrollToSection={scrollToSection} />

        <div className="relative z-[2]">
          {sectionOrder.map((sectionId) => (
            <section
              key={sectionId}
              id={sectionId}
              data-section-sentinel
              className="relative h-screen"
              aria-hidden="true"
            />
          ))}
        </div>

        <div className="pointer-events-none fixed inset-0 z-[15]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              className="pointer-events-auto h-screen"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              {renderActiveSection()}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="fixed bottom-6 left-1/2 z-[20] -translate-x-1/2 rounded-full border border-white/15 bg-black/40 px-4 py-2 backdrop-blur-xl">
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/60">{activeSection}</p>
        </div>
      </main>
    </div>
  );
}

export default App;
