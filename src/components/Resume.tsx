import { motion } from 'framer-motion';
import { Button } from './Button';
import { Section } from './Section';

export const Resume: React.FC = () => {
  return (
    <Section id="resume" title="">
      <motion.div
        className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-12 backdrop-blur-2xl"
        initial={{ opacity: 0, y: 36 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75 }}
      >
        <p className="text-[10px] uppercase tracking-[0.38em] text-white/35">Resume</p>
        <h3 className="mt-6 text-4xl md:text-6xl leading-[1] font-space-grotesk text-white/92">
          Built with code. Refined with intention.
        </h3>
        <p className="mt-5 text-lg text-white/70 leading-relaxed max-w-2xl">
          A concise overview of education, technical depth, and product-focused execution.
        </p>

        <div className="mt-10">
          <Button
            label="Download Resume"
            href="/resume.pdf"
            variant="primary"
            size="lg"
          />
        </div>
      </motion.div>
    </Section>
  );
};
