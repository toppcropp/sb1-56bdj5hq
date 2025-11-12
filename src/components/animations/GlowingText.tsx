import { motion } from "framer-motion";

interface GlowingTextProps {
  children: string;
  className?: string;
  delay?: number;
}

export const GlowingText = ({ children, className = "", delay = 0 }: GlowingTextProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
