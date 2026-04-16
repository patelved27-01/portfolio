import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

interface ButtonProps {
  label: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  href?: string;
}

export const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  href,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const magneticX = useMotionValue(0);
  const magneticY = useMotionValue(0);
  const magneticSpringX = useSpring(magneticX, { stiffness: 260, damping: 18 });
  const magneticSpringY = useSpring(magneticY, { stiffness: 260, damping: 18 });

  const handlePointerMove = (event: React.MouseEvent<HTMLElement>) => {
    const element = buttonRef.current;
    if (!element) {
      return;
    }

    const rect = element.getBoundingClientRect();
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);

    setMousePosition({ x: localX, y: localY });
    magneticX.set(offsetX * 0.16);
    magneticY.set(offsetY * 0.16);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    magneticX.set(0);
    magneticY.set(0);
  };

  useEffect(() => {
    if (!isHovered) {
      magneticX.set(0);
      magneticY.set(0);
    }
  }, [isHovered, magneticX, magneticY]);

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const variantClasses = {
    primary: variant === 'primary'
      ? 'bg-white/10 text-white border border-white/15 backdrop-blur-xl hover:bg-white/15'
      : 'bg-dark-secondary text-accent-blue border border-accent-blue/50 hover:bg-accent-blue/10',
    secondary:
      'bg-transparent text-white/80 border border-white/15 hover:bg-white/5',
  };

  const buttonContent = (
    <>
      <motion.div
        className="relative z-10 flex items-center gap-2"
        transition={{ duration: 0.2 }}
      >
        {label}
      </motion.div>
      {isHovered && (
        <motion.div
          className="absolute inset-0 rounded-lg overflow-hidden pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute w-2 h-2 bg-white rounded-full pointer-events-none"
            style={{
              left: mousePosition.x,
              top: mousePosition.y,
              boxShadow: '0 0 20px rgba(255,255,255,0.5)',
            }}
            animate={{
              boxShadow: ['0 0 20px rgba(255,255,255,0.5)', '0 0 5px rgba(255,255,255,0.1)'],
            }}
            transition={{ duration: 0.5 }}
          />
        </motion.div>
      )}
    </>
  );

  const buttonClassName = `
    relative ${sizeClasses[size]} ${variantClasses[variant]}
    font-semibold rounded-lg overflow-hidden
    transition-all duration-300 cursor-pointer
    shadow-[0_0_0_rgba(0,0,0,0)] hover:shadow-[0_0_30px_rgba(255,255,255,0.08)] ${className}
  `;

  if (href) {
    return (
      <motion.a
        ref={buttonRef as any}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="interactive"
        className={buttonClassName}
        style={{ x: magneticSpringX, y: magneticSpringY }}
        onMouseMove={handlePointerMove}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={handlePointerLeave}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {buttonContent}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={buttonRef as any}
      onClick={onClick}
      data-cursor="interactive"
      className={buttonClassName}
      style={{ x: magneticSpringX, y: magneticSpringY }}
      onMouseMove={handlePointerMove}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={handlePointerLeave}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {buttonContent}
    </motion.button>
  );
};
