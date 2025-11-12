import { motion } from "framer-motion";
import { ParticlesBackground } from "./animations/ParticlesBackground";
import { TrendingUp, Users, Star } from "lucide-react";
import Button from "./Button";

const Hero = () => {
  const stats = [
    { number: "5000+", label: "Готовых сайтов", icon: TrendingUp },
    { number: "+67%", label: "Средний рост клиентов", icon: Users },
    { number: "4.9", label: "Звёзды рейтинга", icon: Star },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <ParticlesBackground />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/10 via-transparent to-transparent" />

      <div className="relative z-10 text-center max-w-4xl px-4 sm:px-6">
        {/* Заголовок с Orbitron */}
        <motion.h1
          className="font-orbitron font-black text-7xl sm:text-8xl md:text-9xl leading-tight bg-gradient-to-r from-neon-purple via-neon-blue to-neon-pink bg-clip-text text-transparent drop-shadow-lg mb-6"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.5,
            ease: "easeInOut",
            type: "spring",
            stiffness: 80,
            damping: 20
          }}
        >
          NeonForge
        </motion.h1>

        {/* Подзаголовок */}
        <motion.p
          className="font-orbitron text-2xl sm:text-3xl font-bold text-white mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
        >
          Запусти идею за 5 минут
        </motion.p>

        {/* Описание */}
        <motion.p
          className="font-inter text-gray-300 text-lg mb-8 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
        >
          Готовые сайты для бизнеса — простое управление, мгновенная публикация
        </motion.p>

        {/* CTA Кнопки */}
        <motion.div
          className="flex gap-4 justify-center mb-16 flex-wrap"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
        >
          <Button variant="primary">Создать сайт</Button>
          <Button variant="secondary">Посмотреть примеры</Button>
        </motion.div>

        {/* Статистика с иконками */}
        <motion.div
          className="flex justify-center gap-8 flex-wrap mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
        >
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="flex flex-col items-center"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="w-6 h-6 text-neon-blue" />
                  <span className="font-orbitron text-2xl font-bold text-neon-purple">
                    {stat.number}
                  </span>
                </div>
                <p className="font-inter text-sm text-gray-400">{stat.label}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
