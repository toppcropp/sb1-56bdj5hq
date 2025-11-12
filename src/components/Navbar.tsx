import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles, User } from 'lucide-react';
import { Button } from './ui/Button';
import { useAuthStore } from '../store/authStore';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user } = useAuthStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'ВОЗМОЖНОСТИ', href: '#features' },
    { name: 'ПРИМЕРЫ', href: '#examples' },
    { name: 'ТАРИФЫ', href: '#pricing' },
    { name: 'ПОДДЕРЖКА', href: '#support' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${isScrolled ? 'bg-surface/80 backdrop-blur-xl border-b border-primary-purple/20' : 'bg-transparent'}
      `}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <motion.h1
              className="font-orbitron font-bold text-2xl bg-gradient-to-r from-neon-purple to-neon-blue bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              NeonForge
            </motion.h1>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-text-secondary hover:text-neon-purple hover:neon-text-purple transition-all duration-300 font-semibold"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <Link to="/dashboard">
                <Button variant="primary" icon={<User className="w-5 h-5" />}>
                  КАБИНЕТ
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost">ВОЙТИ</Button>
                </Link>
                <Link to="/signup">
                  <Button variant="primary" icon={<Sparkles className="w-5 h-5" />} className="pulse-glow">
                    СОЗДАТЬ САЙТ
                  </Button>
                </Link>
              </>
            )}
          </div>

          <button
            className="md:hidden text-neon-purple"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-surface/95 backdrop-blur-lg border-t-2 border-neon-purple/30"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-text-secondary hover:text-neon-purple hover:neon-text-purple transition-all duration-300 font-semibold py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="flex flex-col gap-3 mt-4">
                {user ? (
                  <Link to="/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="primary" className="w-full" icon={<User className="w-5 h-5" />}>
                      КАБИНЕТ
                    </Button>
                  </Link>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                      <Button variant="ghost" className="w-full">ВОЙТИ</Button>
                    </Link>
                    <Link to="/signup" onClick={() => setIsMobileMenuOpen(false)}>
                      <Button variant="primary" className="w-full" icon={<Sparkles className="w-5 h-5" />}>
                        СОЗДАТЬ САЙТ
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
