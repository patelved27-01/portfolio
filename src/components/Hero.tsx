import { motion } from 'framer-motion';
import { Button } from './Button';

interface HeroProps {
  scrollToSection: (id: string) => void;
  isBootComplete: boolean;
}

export const Hero: React.FC<HeroProps> = ({ scrollToSection, isBootComplete }) => {
  return (
    <motion.section
      data-section-view="hero"
      className="relative flex h-screen items-center justify-center overflow-hidden bg-[#050505] px-6 py-10 md:px-12 xl:px-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: isBootComplete ? 1 : 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_14%_18%,rgba(0,212,255,0.12),transparent_34%),radial-gradient(circle_at_86%_82%,rgba(176,38,255,0.1),transparent_35%)]" />
        <div className="absolute inset-0 opacity-[0.045] [background-size:6px_6px] [background-image:linear-gradient(rgba(255,255,255,0.75)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.75)_1px,transparent_1px)]" />
      </div>

      <motion.div
        className="pointer-events-none absolute left-20 top-20 z-10 hidden max-w-[220px] rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 backdrop-blur-md xl:block"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: isBootComplete ? 1 : 0, y: isBootComplete ? 0 : 8 }}
        transition={{ delay: 0.25, duration: 0.45, ease: 'easeOut' }}
      >
        <p className="text-[10px] uppercase tracking-[0.28em] text-white/40">Narrative</p>
        <p className="mt-1 text-xs font-medium tracking-[0.08em] text-white/70">
          Interface Active
        </p>
      </motion.div>

      <motion.div
        className="pointer-events-none absolute right-20 top-20 z-10 hidden max-w-[250px] rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 backdrop-blur-md xl:block"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: isBootComplete ? 1 : 0, y: isBootComplete ? 0 : 8 }}
        transition={{ delay: 0.35, duration: 0.45, ease: 'easeOut' }}
      >
        <p className="text-[10px] uppercase tracking-[0.28em] text-white/40">Status</p>
        <p className="mt-1 text-xs font-medium tracking-[0.08em] text-white/70">
          System Stable · Vision Active
        </p>
      </motion.div>

      <motion.div
        className="relative z-20 mx-auto flex w-full max-w-[960px] flex-col items-center px-1 text-center"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: isBootComplete ? 1 : 0, y: isBootComplete ? 0 : 18 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
      >
        <h1 className="max-w-[940px] font-space-grotesk text-[2.2rem] font-semibold leading-[1.03] text-white sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.4rem]">
          <span className="block">
            I don&apos;t just build projects.
          </span>
          <span className="mt-3 block text-gradient font-orbitron tracking-[0.035em]">
            I build experiences.
          </span>
        </h1>

        <motion.div
          className="mt-8 max-w-2xl"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: isBootComplete ? 1 : 0, y: isBootComplete ? 0 : 14 }}
          transition={{ delay: 0.8, duration: 0.45, ease: 'easeOut' }}
        >
          <p className="text-base leading-relaxed text-white/68 sm:text-lg md:text-xl">
            Ved Patel · Building Intelligent Systems & Experiences
          </p>
        </motion.div>

        <motion.div
          className="mt-9 flex flex-col items-center gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: isBootComplete ? 1 : 0, y: isBootComplete ? 0 : 12 }}
          transition={{ delay: 0.95, duration: 0.42, ease: 'easeOut' }}
        >
          <Button
            label="Enter Work"
            onClick={() => scrollToSection('projects')}
            variant="primary"
            size="lg"
          />
          <Button
            label="Initiate Contact"
            onClick={() => scrollToSection('contact')}
            variant="secondary"
            size="lg"
          />
        </motion.div>
      </motion.div>
    </motion.section>
  );
};
