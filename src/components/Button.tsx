import { motion } from "framer-motion";

interface ButtonProps {
  children: string;
  variant?: "primary" | "secondary";
  fullWidth?: boolean;
  large?: boolean;
  onClick?: () => void;
}

const Button = ({ children, variant = "primary", fullWidth = false, large = false, onClick }: ButtonProps) => {
  const isPrimary = variant === "primary";
  const sizeClasses = large ? "px-10 py-4 text-lg" : "px-8 py-3";

  return (
    <motion.button
      onClick={onClick}
      className={`font-audiowide font-bold ${sizeClasses} rounded-lg transition-all ${
        fullWidth ? "w-full" : ""
      } ${
        isPrimary
          ? "bg-gradient-to-r from-neon-purple to-neon-pink text-white hover:shadow-lg hover:shadow-purple-500/50"
          : "border-2 border-neon-blue text-neon-blue hover:bg-neon-blue/10"
      }`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {children}
    </motion.button>
  );
};

export default Button;
