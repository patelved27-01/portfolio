import { motion } from 'framer-motion';
import { useState } from 'react';

interface CardProps {
  title: string;
  description: string;
  image?: string;
  tags?: string[];
  onClick?: () => void;
  className?: string;
  showTilt?: boolean;
  layoutId?: string;
}

export const Card: React.FC<CardProps> = ({
  title,
  description,
  image,
  tags = [],
  onClick,
  className = '',
  showTilt = true,
  layoutId,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!showTilt) return;

    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const rotationX = (mouseY - centerY) / 10;
    const rotationY = (centerX - mouseX) / 10;

    setRotation({ x: rotationX, y: rotationY });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <motion.div
      layoutId={layoutId}
      data-cursor="interactive"
      className={`relative group rounded-2xl overflow-hidden bg-white/[0.03] border border-white/10 backdrop-blur-2xl transition-all duration-300 ${className}`}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onHoverStart={() => setIsHovered(true)}
      whileHover={{ scale: 1.05 }}
      style={{
        transformStyle: 'preserve-3d' as any,
        transform: showTilt
          ? `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`
          : 'none',
      }}
    >
      {/* Background Glow */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-accent-blue/0 via-accent-violet/0 to-accent-blue/0 opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-300"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 0.2 : 0 }}
      />

      {/* Image Section */}
      {image && (
        <div className="relative h-48 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
        </div>
      )}

      {/* Content */}
      <div className="relative p-6 z-10">
        <motion.h3
          className="text-xl font-bold text-white mb-2 transition-colors"
          initial={{ color: '#ffffff' }}
          animate={{ color: isHovered ? '#8fd7ff' : '#ffffff' }}
        >
          {title}
        </motion.h3>

        <p className="text-gray-400 text-sm mb-4 line-clamp-3">
          {description}
        </p>

        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <motion.span
                key={index}
                className="px-3 py-1 text-xs rounded-full bg-accent-blue/10 text-accent-blue border border-accent-blue/30 transition-all"
                whileHover={{ scale: 1.1, backgroundColor: 'rgba(0, 212, 255, 0.2)' }}
              >
                {tag}
              </motion.span>
            ))}
          </div>
        )}
      </div>

      {/* Glow Border on Hover */}
      <motion.div
        className="absolute inset-0 rounded-xl pointer-events-none"
        initial={{ boxShadow: '0 0 0px rgba(0, 212, 255, 0)' }}
        animate={{
          boxShadow: isHovered
            ? '0 0 20px rgba(0, 212, 255, 0.5), inset 0 0 20px rgba(0, 212, 255, 0.1)'
            : '0 0 0px rgba(0, 212, 255, 0)',
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};
