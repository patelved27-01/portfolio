import { motion } from 'framer-motion';
import { Section } from './Section';

const storyLines = [
  {
    id: 'line-1',
    text: 'From logic gates...',
    alignment: 'text-left',
    delay: 0,
  },
  {
    id: 'line-2',
    text: 'To intelligent systems...',
    alignment: 'mx-auto text-center',
    delay: 0.14,
  },
  {
    id: 'line-3',
    text: 'To building the future with AI.',
    alignment: 'ml-auto text-right',
    delay: 0.28,
  },
];

export const StoryScroll: React.FC = () => {
  return (
    <Section id="story" title="" className="pt-24">
      <div className="flex h-full flex-col justify-center gap-10">
        {storyLines.map((line) => (
          <motion.article
            key={line.id}
            className="flex min-h-[18vh] items-center"
            initial={{ opacity: 0, y: 38, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.72, delay: line.delay, ease: 'easeOut' }}
          >
            <p
              className={`max-w-4xl text-4xl font-space-grotesk leading-[1.06] text-white/90 sm:text-5xl md:text-6xl ${line.alignment}`}
            >
              {line.text}
            </p>
          </motion.article>
        ))}
      </div>
    </Section>
  );
};
