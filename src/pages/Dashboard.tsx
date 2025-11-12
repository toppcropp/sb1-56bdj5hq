import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  Layout,
  PlusCircle,
  User,
  CreditCard,
  HelpCircle,
  Settings,
  LogOut,
  Globe,
  Users,
  TrendingUp,
  Wallet,
  Eye,
  MousePointer,
  Mail,
  Edit,
  BarChart,
  Trash,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAuthStore } from '../store/authStore';
import { supabase } from '../lib/supabase';
import toast from 'react-hot-toast';

export function Dashboard() {
  const { user, setUser } = useAuthStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('sites');
  const [userName, setUserName] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchUserData = async () => {
      const { data } = await supabase
        .from('users')
        .select('name')
        .eq('id', user.id)
        .maybeSingle();

      if (data) {
        setUserName(data.name);
      }
    };

    fetchUserData();
  }, [user, navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    toast.success('Вы вышли из системы');
    navigate('/');
  };

  const sidebarItems = [
    { icon: Layout, label: 'МОИ САЙТЫ', id: 'sites' },
    { icon: PlusCircle, label: 'СОЗДАТЬ САЙТ', id: 'create' },
    { icon: User, label: 'ПРОФИЛЬ', id: 'profile' },
    { icon: CreditCard, label: 'БИЛЛИНГ', id: 'billing' },
    { icon: HelpCircle, label: 'ПОДДЕРЖКА', id: 'support' },
    { icon: Settings, label: 'НАСТРОЙКИ', id: 'settings' },
  ];

  const stats = [
    {
      icon: Globe,
      value: '3',
      label: 'АКТИВНЫЕ САЙТЫ',
      trend: '+1 за месяц',
      color: 'purple',
    },
    {
      icon: Users,
      value: '12,543',
      label: 'ПОСЕЩЕНИЯ',
      trend: '+15%',
      color: 'cyan',
    },
    {
      icon: TrendingUp,
      value: '4.8%',
      label: 'КОНВЕРСИЯ',
      trend: '+0.5%',
      color: 'green',
    },
    {
      icon: Wallet,
      value: '2490₽',
      label: 'БАЛАНС',
      trend: 'До 15 дек',
      color: 'pink',
    },
  ];

  const mockSites = [
    {
      id: 1,
      name: 'Bora Cyber Café',
      url: 'bora-cafe.ru',
      status: 'published',
      views: 1234,
      clicks: 56,
      leads: 12,
    },
    {
      id: 2,
      name: 'Luna Neon Beauty',
      url: 'luna-beauty.ru',
      status: 'published',
      views: 856,
      clicks: 43,
      leads: 8,
    },
    {
      id: 3,
      name: 'Новый проект',
      url: null,
      status: 'draft',
      views: 0,
      clicks: 0,
      leads: 0,
    },
  ];

  return (
    <div className="min-h-screen flex pt-16">
      <aside className="fixed left-0 top-16 bottom-0 w-72 bg-surface border-r-2 border-neon-purple/30 overflow-y-auto">
        <div className="p-6">
          <div className="mb-8">
            <h2 className="font-display text-2xl text-neon-purple neon-text-purple mb-1">NEURALHUB</h2>
            <span className="text-xs text-text-secondary">v2.0</span>
          </div>

          <nav className="space-y-2">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-lg
                    transition-all duration-300
                    ${
                      activeTab === item.id
                        ? 'bg-neon-purple/20 border-l-4 border-neon-purple text-neon-purple'
                        : 'text-text-secondary hover:bg-surface/50 hover:text-neon-purple'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-semibold text-sm">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 border-t-2 border-neon-purple/20 bg-surface">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-purple to-neon-cyan flex items-center justify-center border-2 border-neon-purple">
              <span className="font-display text-lg">
                {userName ? userName.charAt(0).toUpperCase() : 'U'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-text-primary truncate">
                {userName || 'Пользователь'}
              </p>
              <p className="text-xs text-text-secondary truncate">{user?.email}</p>
            </div>
          </div>
          <Button
            variant="danger"
            onClick={handleLogout}
            icon={<LogOut className="w-4 h-4" />}
            className="w-full text-sm py-2"
          >
            ВЫХОД
          </Button>
        </div>
      </aside>

      <main className="flex-1 ml-72 p-8">
        <div className="max-w-7xl">
          <div className="mb-8">
            <h1 className="font-display text-heading-m text-neon-purple neon-text-purple mb-2">
              ДОБРО ПОЖАЛОВАТЬ, {userName.toUpperCase() || 'ПОЛЬЗОВАТЕЛЬ'}
            </h1>
            <p className="text-text-secondary">
              {new Date().toLocaleDateString('ru-RU', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <Card glowColor={stat.color as any}>
                    <div className="flex items-start justify-between mb-4">
                      <div className={`text-neon-${stat.color}`}>
                        <Icon className="w-8 h-8" />
                      </div>
                    </div>
                    <div className={`text-3xl font-bold text-neon-${stat.color} mb-1`}>
                      {stat.value}
                    </div>
                    <div className="text-sm text-text-secondary mb-2">{stat.label}</div>
                    <div className="text-xs text-neon-green">{stat.trend}</div>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          <div className="flex gap-4 mb-8">
            <Button variant="primary" icon={<PlusCircle className="w-5 h-5" />} className="pulse-glow">
              СОЗДАТЬ САЙТ
            </Button>
            <Button variant="secondary" icon={<BarChart className="w-5 h-5" />}>
              АНАЛИТИКА
            </Button>
            <Button variant="danger" icon={<HelpCircle className="w-5 h-5" />}>
              ПОДДЕРЖКА
            </Button>
          </div>

          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-2xl text-neon-purple">АКТИВНЫЕ САЙТЫ</h2>
              <select className="bg-surface border-2 border-neon-cyan/30 rounded-lg px-4 py-2 text-sm text-text-primary focus:border-neon-purple focus:outline-none">
                <option>Все</option>
                <option>Активные</option>
                <option>Черновики</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockSites.map((site) => (
                <Card key={site.id} className="group">
                  <div className="aspect-video bg-gradient-to-br from-neon-purple/20 via-neon-cyan/20 to-neon-pink/20 rounded-lg mb-4 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <span className="text-6xl opacity-20 font-display">
                      {site.name.charAt(0)}
                    </span>
                  </div>

                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-neon-purple">{site.name}</h3>
                      {site.url && (
                        <p className="text-sm text-text-secondary flex items-center gap-2">
                          {site.url}
                          <button className="text-neon-cyan hover:text-neon-purple transition-colors">
                            <Eye className="w-4 h-4" />
                          </button>
                        </p>
                      )}
                    </div>
                    <span
                      className={`px-2 py-1 text-xs rounded ${
                        site.status === 'published'
                          ? 'bg-neon-green/20 text-neon-green'
                          : 'bg-text-secondary/20 text-text-secondary'
                      }`}
                    >
                      {site.status === 'published' ? 'АКТИВЕН' : 'ЧЕРНОВИК'}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-neon-purple/20">
                    <div>
                      <div className="flex items-center gap-1 text-text-secondary text-xs mb-1">
                        <Eye className="w-3 h-3" />
                        <span>Просмотров</span>
                      </div>
                      <div className="text-neon-cyan font-semibold">{site.views}</div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1 text-text-secondary text-xs mb-1">
                        <MousePointer className="w-3 h-3" />
                        <span>Кликов</span>
                      </div>
                      <div className="text-neon-pink font-semibold">{site.clicks}</div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1 text-text-secondary text-xs mb-1">
                        <Mail className="w-3 h-3" />
                        <span>Заявок</span>
                      </div>
                      <div className="text-neon-green font-semibold">{site.leads}</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-2 mt-4">
                    <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-neon-purple/10 border border-neon-purple/30 rounded text-neon-purple hover:bg-neon-purple/20 transition-all">
                      <Edit className="w-4 h-4" />
                      <span className="text-xs font-semibold">Редактировать</span>
                    </button>
                    <button className="flex items-center justify-center p-2 bg-neon-cyan/10 border border-neon-cyan/30 rounded text-neon-cyan hover:bg-neon-cyan/20 transition-all">
                      <BarChart className="w-4 h-4" />
                    </button>
                    <button className="flex items-center justify-center p-2 bg-neon-pink/10 border border-neon-pink/30 rounded text-neon-pink hover:bg-neon-pink/20 transition-all">
                      <Trash className="w-4 h-4" />
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
