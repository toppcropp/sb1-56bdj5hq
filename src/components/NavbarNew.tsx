import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Button from "./Button";

const NavbarNew = () => {
  return (
    <motion.nav
      className="fixed top-0 w-full bg-black/50 backdrop-blur-md border-b border-neon-purple/20 z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <Link to="/">
          <motion.h2
            className="font-orbitron font-bold text-2xl bg-gradient-to-r from-neon-purple to-neon-blue bg-clip-text text-transparent"
            whileHover={{ scale: 1.05 }}
          >
            NeonForge
          </motion.h2>
        </Link>

        <div className="hidden sm:flex gap-8 items-center font-inter">
          <motion.a href="#features" whileHover={{ color: "#00d4ff" }} className="text-white">
            Возможности
          </motion.a>
          <motion.a href="#pricing" whileHover={{ color: "#00d4ff" }} className="text-white">
            Тарифы
          </motion.a>
          <motion.a href="#support" whileHover={{ color: "#00d4ff" }} className="text-white">
            Поддержка
          </motion.a>
        </div>

        <Button variant="primary">Создать сайт</Button>
      </div>
    </motion.nav>
  );
};

export default NavbarNew;
