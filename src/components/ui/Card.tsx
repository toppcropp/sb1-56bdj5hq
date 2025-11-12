import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: ReactNode;
  className?: string;
  glowColor?: 'purple' | 'blue' | 'mint' | 'pink';
  hover?: boolean;
}

export function Card({ children, className = '', glowColor = 'purple', hover = true }: CardProps) {
  const glowClasses = {
    purple: 'border-primary-purple/20 hover:border-primary-purple/50',
    blue: 'border-primary-blue/20 hover:border-primary-blue/50',
    mint: 'border-primary-mint/20 hover:border-primary-mint/50',
    pink: 'border-primary-pink/20 hover:border-primary-pink/50',
  };

  const hoverGlowClasses = {
    purple: 'hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]',
    blue: 'hover:shadow-[0_0_30px_rgba(96,165,250,0.5)]',
    mint: 'hover:shadow-[0_0_30px_rgba(110,231,183,0.5)]',
    pink: 'hover:shadow-[0_0_30px_rgba(244,114,182,0.5)]',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={hover ? { y: -10, scale: 1.02 } : {}}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`
        relative bg-surface/80 backdrop-blur-xl rounded-2xl border
        p-6 transition-all duration-300
        ${glowClasses[glowColor]}
        ${hoverGlowClasses[glowColor]}
        ${className}
      `}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary-purple/5 via-transparent to-primary-blue/5 rounded-2xl pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
