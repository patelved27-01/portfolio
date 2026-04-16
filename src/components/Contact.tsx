import { motion } from 'framer-motion';
import { useState } from 'react';
import { Section } from './Section';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const socialLinks = [
    {
      name: 'GitHub',
      icon: 'GH',
      url: 'https://github.com/vedpatel',
    },
    {
      name: 'LinkedIn',
      icon: 'IN',
      url: 'https://linkedin.com/in/vedpatel',
    },
    {
      name: 'Email',
      icon: 'EM',
      url: 'mailto:vedpatel@example.com',
    },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate form submission (replace with actual API call)
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitStatus('idle'), 3000);
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Section id="contact" title="">
      <motion.div
        className="mx-auto max-w-5xl"
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <p className="text-[10px] uppercase tracking-[0.38em] text-white/35">Final</p>
        <h2 className="mt-6 text-5xl md:text-7xl leading-[0.96] text-white/92 font-space-grotesk">
          Let&apos;s build something that matters.
        </h2>

        <form onSubmit={handleSubmit} className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="space-y-5 md:col-span-2">
            <div className="relative">
              <motion.input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-white/[0.03] border border-white/12 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition-colors"
                whileFocus={{
                  boxShadow: '0 0 24px rgba(143, 215, 255, 0.14)',
                }}
              />
            </div>

            <div className="relative">
              <motion.input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-white/[0.03] border border-white/12 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition-colors"
                whileFocus={{
                  boxShadow: '0 0 24px rgba(143, 215, 255, 0.14)',
                }}
              />
            </div>

            <div className="relative">
              <motion.textarea
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-6 py-4 bg-white/[0.03] border border-white/12 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition-colors resize-none"
                whileFocus={{
                  boxShadow: '0 0 24px rgba(143, 215, 255, 0.14)',
                }}
              />
            </div>
          </div>

          <div className="md:col-span-2 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.name}
                  data-cursor="interactive"
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 min-w-11 rounded-full border border-white/15 bg-white/[0.03] px-4 flex items-center justify-center text-xs tracking-[0.2em] text-white/70 transition hover:text-white hover:bg-white/[0.1]"
                  whileHover={{ y: -2, scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>

            <motion.button
              type="submit"
              disabled={isSubmitting}
              className={`rounded-full border px-7 py-3 text-xs uppercase tracking-[0.28em] transition ${
                isSubmitting
                  ? 'border-white/15 text-white/45'
                  : 'border-white/25 bg-white/[0.06] text-white/85 hover:bg-white/[0.12]'
              }`}
              whileHover={!isSubmitting ? { scale: 1.03 } : {}}
              whileTap={!isSubmitting ? { scale: 0.97 } : {}}
            >
              {isSubmitting ? 'Sending' : 'Send'}
            </motion.button>
          </div>
        </form>

        {submitStatus === 'success' && (
          <p className="mt-5 text-sm text-emerald-300/80">Message sent successfully.</p>
        )}
        {submitStatus === 'error' && (
          <p className="mt-5 text-sm text-red-300/80">Something went wrong. Please retry.</p>
        )}
      </motion.div>
    </Section>
  );
};
