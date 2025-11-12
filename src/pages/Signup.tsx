import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { supabase } from '../lib/supabase';
import toast from 'react-hot-toast';

export function Signup() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const getPasswordStrength = (password: string) => {
    if (password.length < 6) return { strength: 0, label: 'Слабый', color: 'red' };
    if (password.length < 8) return { strength: 1, label: 'Средний', color: 'neon-pink' };
    if (password.length >= 12) return { strength: 3, label: 'Отличный', color: 'neon-green' };
    return { strength: 2, label: 'Хороший', color: 'neon-cyan' };
  };

  const passwordStrength = getPasswordStrength(formData.password);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!agreedToTerms) {
      toast.error('Необходимо согласиться с условиями использования');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error('Пароли не совпадают');
      return;
    }

    if (formData.password.length < 8) {
      toast.error('Пароль должен содержать минимум 8 символов');
      return;
    }

    setIsLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            name: formData.name,
          },
        },
      });

      if (error) throw error;

      if (data.user) {
        await supabase.from('users').insert({
          id: data.user.id,
          email: formData.email,
          name: formData.name,
          plan: 'starter',
        });

        toast.success('Аккаунт создан! Добро пожаловать!');
        navigate('/dashboard');
      }
    } catch (error: any) {
      toast.error(error.message || 'Ошибка регистрации');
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
              ДОБРО ПОЖАЛОВАТЬ В СИСТЕМУ
            </h1>
            <p className="text-xl text-text-secondary mb-8">
              Создайте аккаунт и начните создавать сайты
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
                <h2 className="font-display text-3xl text-neon-purple mb-2">ИНИЦИАЛИЗАЦИЯ АККАУНТА</h2>
                <p className="text-text-secondary">Заполните данные для входа в систему</p>
              </div>

              <form onSubmit={handleSignup} className="space-y-6">
                <Input
                  type="text"
                  name="name"
                  label="ПОЛНОЕ ИМЯ"
                  placeholder="Иван Иванов"
                  icon={<User className="w-5 h-5" />}
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

                <Input
                  type="email"
                  name="email"
                  label="EMAIL"
                  placeholder="example@mail.ru"
                  icon={<Mail className="w-5 h-5" />}
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

                <div>
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    label="ПАРОЛЬ"
                    placeholder="Минимум 8 символов"
                    icon={<Lock className="w-5 h-5" />}
                    rightIcon={
                      <button type="button" onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    }
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                  {formData.password && (
                    <div className="mt-2">
                      <div className="flex items-center gap-2 mb-1">
                        {[...Array(4)].map((_, i) => (
                          <div
                            key={i}
                            className={`h-1 flex-1 rounded ${
                              i <= passwordStrength.strength
                                ? `bg-${passwordStrength.color}`
                                : 'bg-surface'
                            }`}
                          />
                        ))}
                      </div>
                      <p className={`text-xs text-${passwordStrength.color}`}>
                        Сила пароля: {passwordStrength.label}
                      </p>
                    </div>
                  )}
                </div>

                <Input
                  type={showPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  label="ПОВТОРИТЕ ПАРОЛЬ"
                  placeholder="Введите пароль ещё раз"
                  icon={<Lock className="w-5 h-5" />}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  error={
                    formData.confirmPassword && formData.password !== formData.confirmPassword
                      ? 'Пароли не совпадают'
                      : ''
                  }
                  required
                />

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                    className="w-5 h-5 mt-0.5 bg-surface border-2 border-neon-cyan/30 rounded focus:ring-neon-purple"
                  />
                  <span className="text-sm text-text-secondary">
                    Я согласен с{' '}
                    <Link to="/terms" className="text-neon-purple hover:neon-text-purple">
                      условиями использования
                    </Link>{' '}
                    и{' '}
                    <Link to="/privacy" className="text-neon-purple hover:neon-text-purple">
                      политикой конфиденциальности
                    </Link>
                  </span>
                </label>

                <Button type="submit" variant="primary" className="w-full pulse-glow" isLoading={isLoading}>
                  ИНИЦИАЛИЗИРОВАТЬ АККАУНТ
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
                <span className="text-text-secondary">Уже есть аккаунт? </span>
                <Link to="/login" className="text-neon-purple hover:neon-text-purple transition-all font-semibold">
                  ВОЙТИ
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
