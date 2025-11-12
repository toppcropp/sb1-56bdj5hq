import { motion } from 'framer-motion';
import { Sparkles, Grid, Zap, BarChart, Share2, Shield, Check, TrendingUp, Users, Star } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { TypingEffect } from '../components/animations/TypingEffect';
import { CounterAnimation } from '../components/animations/CounterAnimation';

export function Home() {
  const features = [
    { icon: Zap, title: 'Быстрая генерация сайта', description: 'Создайте полноценный сайт за считанные минуты с помощью интеллектуальных шаблонов', color: 'purple' },
    { icon: Grid, title: 'Полная настройка', description: 'Редактируйте каждый элемент вашего сайта с помощью удобного конструктора', color: 'blue' },
    { icon: BarChart, title: 'Встроенная аналитика', description: 'Отслеживайте посещения, конверсии и поведение пользователей в реальном времени', color: 'mint' },
    { icon: Share2, title: 'SEO-оптимизация', description: 'Автоматическая настройка метатегов и оптимизация для поисковых систем', color: 'pink' },
    { icon: Share2, title: 'Интеграция с соцсетями', description: 'Подключите Instagram, VK, Telegram и другие платформы одним кликом', color: 'purple' },
    { icon: Shield, title: 'Быстрый и безопасный хостинг', description: 'Мгновенная публикация с SSL-сертификатом и защитой от DDoS-атак', color: 'blue' },
  ];

  const examples = [
    { name: 'Coffee Shop', category: 'Кофейня', views: '3500', conversion: '+72%', gradient: 'from-amber-500/20 to-orange-500/20' },
    { name: 'Beauty Salon', category: 'Салон красоты', views: '2800', conversion: '+85%', gradient: 'from-pink-500/20 to-rose-500/20' },
    { name: 'Auto Service', category: 'Автосервис', views: '1900', conversion: '+58%', gradient: 'from-blue-500/20 to-cyan-500/20' },
    { name: 'Travel Agency', category: 'Турагентство', views: '4200', conversion: '+91%', gradient: 'from-emerald-500/20 to-teal-500/20' },
  ];

  const plans = [
    { name: 'Минимум', price: '890', description: 'Для старта вашего бизнеса', features: ['3 страницы сайта', 'До 10 товаров/услуг', 'Форма обратной связи', 'Базовая аналитика', 'Email поддержка', 'Хостинг + SSL'], color: 'blue', popular: false },
    { name: 'Средний', price: '2490', description: 'Для растущего бизнеса', features: ['До 10 страниц сайта', 'До 50 товаров/услуг', 'Интеграция с соцсетями', 'Email-рассылки (1000/мес)', 'Календарь бронирования', 'Расширенная аналитика', 'Приоритетная поддержка', 'SEO-оптимизация'], color: 'purple', popular: true },
    { name: 'Бизнес', price: '4990', description: 'Для корпораций', features: ['Безлимитные страницы', 'Безлимитные товары', 'Платёжные шлюзы', 'CRM система', 'API доступ', 'Персональный менеджер', 'SLA 99.9%', 'Индивидуальные доработки'], color: 'mint', popular: false },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden floating-shapes gradient-mesh">
        <div className="container mx-auto px-4 py-32 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center max-w-5xl mx-auto">
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} className="mb-8">
              <h1 className="font-display text-7xl md:text-8xl lg:text-9xl font-bold mb-4">
                <span className="gradient-text">NeonForge</span>
              </h1>
            </motion.div>
            <TypingEffect
              text="Запусти идею за 5 минут"
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white glow-text-purple"
              speed={80}
            />
            <p className="text-xl md:text-2xl text-text-secondary mb-12 max-w-3xl mx-auto">Готовые сайты для бизнеса — простое управление, мгновенная публикация</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Button variant="primary" icon={<Sparkles className="w-5 h-5" />} className="w-full sm:w-auto text-lg px-8 py-4">Создать сайт</Button>
              <Button variant="secondary" icon={<Grid className="w-5 h-5" />} className="w-full sm:w-auto text-lg px-8 py-4">Примеры работ</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {[
                { label: 'Сайтов создано', value: 5000, suffix: '+', icon: TrendingUp },
                { label: 'Средний рост заявок', value: 67, suffix: '%', prefix: '+', icon: Users },
                { label: 'Рейтинг пользователей', value: 4.9, suffix: '★', icon: Star }
              ].map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 * index, type: "spring" }}
                    className="bg-surface/50 backdrop-blur-xl rounded-2xl p-6 border border-primary-purple/20 hover:border-primary-purple/40 hover:soft-glow-purple transition-all duration-300"
                  >
                    <div className="flex items-center justify-center mb-3">
                      <Icon className="w-8 h-8 text-primary-purple" />
                    </div>
                    <div className="text-3xl font-bold text-primary-purple mb-2 flex items-center justify-center">
                      {stat.prefix && <span>{stat.prefix}</span>}
                      <CounterAnimation target={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-sm text-text-secondary">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="py-24 relative">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4 glow-text-blue">Всё для вашего успеха</h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">Мощные инструменты для создания и развития вашего бизнеса в интернете</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 * index, type: "spring" }}>
                  <Card glowColor={feature.color as any} className="h-full">
                    <div className="flex flex-col h-full">
                      <div className="w-14 h-14 rounded-xl bg-primary-purple/10 flex items-center justify-center mb-4">
                        <Icon className="w-7 h-7 text-primary-purple" />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                      <p className="text-text-secondary flex-grow">{feature.description}</p>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="examples" className="py-24 bg-surface/30">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4 glow-text-mint">Примеры наших работ</h2>
            <p className="text-xl text-text-secondary">Реальные сайты, созданные на платформе NeonForge</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {examples.map((example, index) => (
              <motion.div key={index} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 * index, type: "spring" }}>
                <Card className="overflow-hidden group cursor-pointer">
                  <div className={`aspect-video bg-gradient-to-br ${example.gradient} rounded-xl mb-4 flex items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                    <span className="text-6xl font-display text-white/20 relative z-10">{example.name.split(' ')[0].charAt(0)}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{example.name}</h3>
                  <p className="text-sm text-text-secondary mb-4">{example.category}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-primary-blue">{example.views} просмотров</span>
                    <span className="text-primary-mint">{example.conversion} конверсия</span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-24">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4 glow-text-pink">Выберите свой план</h2>
            <p className="text-xl text-text-secondary mb-4">Все планы включают хостинг, SSL и техподдержку</p>
            <p className="text-primary-mint font-semibold">💰 Сэкономьте 20% при оплате за год</p>
          </motion.div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 * index, type: "spring" }} className={plan.popular ? 'lg:scale-105 lg:-mt-4' : ''}>
                <Card glowColor={plan.color as any} className={`h-full ${plan.popular ? 'border-2' : ''}`}>
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary-purple to-primary-blue text-white px-6 py-2 rounded-full text-sm font-button">Популярный выбор</div>
                  )}
                  <div className="mb-4">
                    <h3 className="font-display text-2xl font-bold text-white mb-2">{plan.name}</h3>
                    <p className="text-text-secondary text-sm">{plan.description}</p>
                  </div>
                  <div className="mb-6">
                    <span className="text-5xl font-bold text-primary-purple">{plan.price}₽</span>
                    <span className="text-text-secondary ml-2">/месяц</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm">
                        <Check className="w-5 h-5 text-primary-mint flex-shrink-0 mt-0.5" />
                        <span className="text-text-primary">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant={plan.popular ? 'primary' : 'secondary'} className="w-full text-lg py-4">Подключить</Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-surface/50 to-background relative overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-50" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 glow-text-purple">Готовы начать?</h2>
            <p className="text-xl text-text-secondary mb-8">Присоединяйтесь к тысячам предпринимателей, которые уже развивают свой бизнес с NeonForge</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="primary" icon={<Sparkles className="w-5 h-5" />} className="w-full sm:w-auto text-lg px-8 py-4">Создать сайт бесплатно</Button>
              <Button variant="secondary" className="w-full sm:w-auto text-lg px-8 py-4">Связаться с нами</Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
