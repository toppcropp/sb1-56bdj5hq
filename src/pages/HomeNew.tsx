import Hero from '../components/Hero';
import PricingCards from '../components/PricingCards';
import { motion } from 'framer-motion';
import { Zap, Grid, BarChart, Share2, Shield } from 'lucide-react';
import { Card } from '../components/ui/Card';

export function HomeNew() {
  const features = [
    { icon: Zap, title: 'Быстрая генерация сайта', description: 'Создайте полноценный сайт за считанные минуты с помощью интеллектуальных шаблонов', color: 'purple' },
    { icon: Grid, title: 'Полная настройка', description: 'Редактируйте каждый элемент вашего сайта с помощью удобного конструктора', color: 'blue' },
    { icon: BarChart, title: 'Встроенная аналитика', description: 'Отслеживайте посещения, конверсии и поведение пользователей в реальном времени', color: 'mint' },
    { icon: Share2, title: 'SEO-оптимизация', description: 'Автоматическая настройка метатегов и оптимизация для поисковых систем', color: 'pink' },
    { icon: Share2, title: 'Интеграция с соцсетями', description: 'Подключите Instagram, VK, Telegram и другие платформы одним кликом', color: 'purple' },
    { icon: Shield, title: 'Быстрый и безопасный хостинг', description: 'Мгновенная публикация с SSL-сертификатом и защитой от DDoS-атак', color: 'blue' },
  ];

  return (
    <div className="min-h-screen bg-black">
      <Hero />

      <section id="features" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-orbitron font-bold text-4xl md:text-5xl text-white mb-4">Всё для вашего успеха</h2>
          <p className="font-inter text-xl text-gray-400 max-w-2xl mx-auto">Мощные инструменты для создания и развития вашего бизнеса в интернете</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index, type: "spring" }}
              >
                <Card glowColor={feature.color as any} className="h-full">
                  <div className="flex flex-col h-full">
                    <div className="w-14 h-14 rounded-xl bg-neon-purple/10 flex items-center justify-center mb-4">
                      <Icon className="w-7 h-7 text-neon-purple" />
                    </div>
                    <h3 className="font-orbitron text-xl font-bold text-white mb-3">{feature.title}</h3>
                    <p className="font-inter text-gray-400 flex-grow">{feature.description}</p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      <PricingCards />

      <section className="py-24 px-4 sm:px-6 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-orbitron font-bold text-4xl md:text-5xl text-white mb-6">Готовы начать?</h2>
            <p className="font-inter text-xl text-gray-400 mb-8">Присоединяйтесь к тысячам предпринимателей, которые уже развивают свой бизнес с NeonForge</p>
            <motion.button
              className="font-audiowide font-bold px-8 py-4 rounded-lg bg-gradient-to-r from-neon-purple to-neon-pink text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Создать сайт бесплатно
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
