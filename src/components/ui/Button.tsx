import { ButtonHTMLAttributes, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  isLoading?: boolean;
  icon?: ReactNode;
}

export function Button({
  children,
  variant = 'primary',
  isLoading = false,
  icon,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const variants = {
    primary: 'bg-gradient-to-r from-primary-purple to-primary-blue text-white soft-glow-purple hover:soft-glow-blue border-0',
    secondary: 'bg-surface text-primary-blue border-2 border-primary-blue/30 hover:border-primary-blue hover:bg-primary-blue/10',
    danger: 'bg-surface text-primary-pink border-2 border-primary-pink/30 hover:border-primary-pink hover:bg-primary-pink/10',
    ghost: 'border-transparent text-text-secondary hover:text-primary-purple',
  };

  return (
    <motion.button
      whileHover={{
        scale: disabled || isLoading ? 1 : 1.05,
        y: disabled || isLoading ? 0 : -2,
      }}
      whileTap={{
        scale: disabled || isLoading ? 1 : [0.95, 1.05, 1],
      }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 17,
        scale: {
          type: "spring",
          stiffness: 500,
          damping: 10,
        }
      }}
      className={`
        relative px-6 py-3 rounded-xl font-button font-semibold
        transition-all duration-300 flex items-center justify-center gap-2
        disabled:opacity-30 disabled:cursor-not-allowed
        ${variants[variant]}
        ${className}
      `}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>ПОДКЛЮЧЕНИЕ...</span>
        </>
      ) : (
        <>
          {icon && <span>{icon}</span>}
          <span>{children}</span>
        </>
      )}
    </motion.button>
  );
}
