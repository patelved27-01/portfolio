import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

interface BootSequenceProps {
  onComplete: () => void;
}

const bootLines = [
  'Not just another developer.',
  'Building systems that think.',
  'Ved Patel.',
];

export const BootSequence: React.FC<BootSequenceProps> = ({ onComplete }) => {
  const [activeLine, setActiveLine] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [completedLines, setCompletedLines] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);
  const scheduledLineRef = useRef<number | null>(null);

  const currentLine = bootLines[activeLine] ?? '';

  useEffect(() => {
    if (finished) return;

    if (charIndex < currentLine.length) {
      const typeTimer = window.setTimeout(() => {
        setTypedText(currentLine.slice(0, charIndex + 1));
        setCharIndex((index) => index + 1);
      }, 38);

      return () => window.clearTimeout(typeTimer);
    }

    if (scheduledLineRef.current !== activeLine) {
      setCompletedLines((lines) => [...lines, currentLine]);
      scheduledLineRef.current = activeLine;
    }

    if (activeLine < bootLines.length - 1) {
      const pauseTimer = window.setTimeout(() => {
        setActiveLine((line) => line + 1);
        setCharIndex(0);
        setTypedText('');
        scheduledLineRef.current = null;
      }, 560);

      return () => window.clearTimeout(pauseTimer);
    }

    const finishTimer = window.setTimeout(() => {
      setFinished(true);
      onComplete();
    }, 880);

    return () => window.clearTimeout(finishTimer);
  }, [activeLine, charIndex, currentLine, finished, onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black text-white"
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
        transition={{ duration: 0.9, ease: 'easeInOut' }}
      >
        <div className="absolute inset-0 boot-noise opacity-40" />
        <div className="absolute inset-0 boot-flicker opacity-25" />
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,212,255,0.08),transparent_45%)]"
          animate={{ opacity: [0.45, 0.7, 0.45] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="absolute inset-0 scanline pointer-events-none" />

        <div className="relative z-10 w-full max-w-2xl px-6">
          <div className="mb-8 flex items-center justify-between text-[10px] uppercase tracking-[0.45em] text-white/35 font-orbitron">
            <span>Cinematic Runtime</span>
            <span>Story Mode</span>
          </div>

          <div className="space-y-3 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-2xl shadow-[0_0_60px_rgba(0,0,0,0.4)]">
            {completedLines.map((line) => (
              <motion.div
                key={line}
                className="font-mono text-sm md:text-base text-white/80"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <span className="text-accent-blue/70">&gt;</span> {line}
              </motion.div>
            ))}

            <motion.div
              className="font-mono text-sm md:text-base text-white/90 glitch-text"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            >
              <span className="text-accent-violet/80">&gt;</span> {typedText}
              <span className="boot-cursor" />
            </motion.div>
          </div>

          <motion.div
            className="mt-8 flex items-center justify-between text-xs uppercase tracking-[0.35em] text-white/25"
            animate={{ opacity: [0.2, 0.45, 0.2] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            <span>Composing Visual Narrative</span>
            <span>Preparing Interface</span>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};