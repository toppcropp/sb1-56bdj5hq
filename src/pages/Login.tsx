import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { supabase } from '../lib/supabase';
import toast from 'react-hot-toast';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      if (data.user) {
        toast.success('Добро пожаловать в систему!');
        navigate('/dashboard');
      }
    } catch (error: any) {
      toast.error(error.message || 'Ошибка входа');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="absolute inset-0 cyber-grid opacity-10" />

      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden lg:block"
          >
            <h1 className="font-display text-heading-l text-neon-purple neon-text-purple mb-6 glitch" data-text="ДОБРО ПОЖАЛОВАТЬ">
              ДОБРО ПОЖАЛОВАТЬ
            </h1>
            <p className="text-xl text-text-secondary mb-8">
              Войдите в систему для доступа к панели управления
            </p>
            <ul className="space-y-4">
              {[
                'Создавайте сайты за минуты',
                'Без кода и дизайнеров',
                'Встроенная аналитика',
                '24/7 поддержка',
              ].map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 * i }}
                  className="flex items-center gap-3 text-text-primary"
                >
                  <span className="w-2 h-2 bg-neon-cyan rounded-full animate-pulse" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="bg-surface/50 backdrop-blur-lg border-2 border-neon-purple/30 rounded-lg p-8 neon-box-purple">
              <div className="mb-8">
                <h2 className="font-display text-3xl text-neon-purple mb-2">ВХОД В СИСТЕМУ</h2>
                <p className="text-text-secondary">Введите данные для доступа</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-6">
                <Input
                  type="email"
                  label="EMAIL"
                  placeholder="example@mail.ru"
                  icon={<Mail className="w-5 h-5" />}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                <Input
                  type={showPassword ? 'text' : 'password'}
                  label="ПАРОЛЬ"
                  placeholder="Введите пароль"
                  icon={<Lock className="w-5 h-5" />}
                  rightIcon={
                    <button type="button" onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  }
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 bg-surface border-2 border-neon-cyan/30 rounded focus:ring-neon-purple"
                    />
                    <span className="text-text-secondary">Запомнить меня</span>
                  </label>
                  <Link to="/forgot-password" className="text-neon-pink hover:neon-text-pink transition-all">
                    Забыли пароль?
                  </Link>
                </div>

                <Button type="submit" variant="primary" className="w-full pulse-glow" isLoading={isLoading}>
                  ПОДКЛЮЧИТЬСЯ
                </Button>
              </form>

              <div className="mt-8">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-neon-cyan/30" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-surface text-text-secondary">ИЛИ</span>
                  </div>
                </div>

                <Button variant="secondary" className="w-full mt-6">
                  ВОЙТИ ЧЕРЕЗ GOOGLE
                </Button>
              </div>

              <div className="mt-8 text-center">
                <span className="text-text-secondary">Нет аккаунта? </span>
                <Link to="/signup" className="text-neon-purple hover:neon-text-purple transition-all font-semibold">
                  ЗАРЕГИСТРИРОВАТЬСЯ
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
