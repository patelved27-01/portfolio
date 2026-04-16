import { motion } from 'framer-motion';
import { Card } from './Card';
import { Section } from './Section';

interface SkillCategory {
  name: string;
  skills: string[];
  icon: string;
}

export const Skills: React.FC = () => {
  const skillCategories: SkillCategory[] = [
    {
      name: 'AI & Machine Learning',
      icon: '01',
      skills: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'Python', 'NLP', 'Computer Vision'],
    },
    {
      name: 'Web Development',
      icon: '02',
      skills: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Vite', 'REST APIs'],
    },
    {
      name: 'Programming',
      icon: '03',
      skills: ['Python', 'JavaScript', 'Java', 'C++', 'SQL', 'Git'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <Section id="skills" title="">
      <div className="mb-12" data-scroll-content>
        <p className="text-[10px] uppercase tracking-[0.38em] text-white/35">Capabilities</p>
      </div>
      <motion.div
        className="grid md:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {skillCategories.map((category, index) => (
          <motion.div key={index} variants={itemVariants}>
            <Card
              title={`${category.icon}  ${category.name}`}
              description={`Depth in ${category.skills.slice(0, 3).join(', ')}`}
              tags={category.skills}
              className="h-full"
              showTilt={true}
            />
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
};
