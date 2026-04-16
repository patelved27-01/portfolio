import { motion } from 'framer-motion';
import { Section } from './Section';

export const About: React.FC = () => {
  const statements = ['I solve problems.', 'I build systems.', 'I keep learning.'];

  return (
    <Section id="about" title="">
      <div className="mx-auto max-w-5xl" data-scroll-content>
        <p className="text-[10px] uppercase tracking-[0.38em] text-white/35">About</p>
        <div className="mt-10 space-y-8">
          {statements.map((statement, index) => (
            <motion.p
              key={statement}
              className="text-4xl sm:text-5xl md:text-7xl leading-[1.02] text-white/90 font-space-grotesk"
              initial={{ opacity: 0, y: 36, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, delay: index * 0.12 }}
            >
              {statement}
            </motion.p>
          ))}
        </div>
      </div>
    </Section>
  );
};
