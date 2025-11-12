import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Button from "./Button";

const PricingCards = () => {
  const plans = [
    {
      name: "Минимум",
      price: "890",
      popular: false,
      features: ["3 страницы", "До 10 услуг", "Форма обратной связи", "Базовая аналитика", "Email поддержка", "Хостинг + SSL"],
    },
    {
      name: "Средний",
      price: "2490",
      popular: true,
      features: ["До 10 страниц", "До 50 услуг", "Интеграция соцсетей", "Email-рассылки", "Календарь бронирования", "Расширенная аналитика", "Приоритетная поддержка"],
    },
    {
      name: "Бизнес",
      price: "4990",
      popular: false,
      features: ["Неограниченные страницы", "Неограниченные услуги", "Платёжные шлюзы (СБП)", "CRM система", "API доступ", "Персональный менеджер", "SLA 99.9%"],
    },
  ];

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="font-orbitron font-bold text-4xl sm:text-5xl text-white mb-4">Выберите свой план</h2>
        <p className="font-inter text-gray-400 text-lg">Все планы включают SSL и техподдержку</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        {plans.map((plan, idx) => (
          <motion.div
            key={idx}
            className={`relative p-8 rounded-2xl border-2 transition-all ${
              plan.popular
                ? "border-neon-purple bg-gradient-to-br from-purple-900/20 to-transparent md:scale-105"
                : "border-gray-700 hover:border-neon-blue bg-gray-900/50"
            }`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            viewport={{ once: true }}
            whileHover={{
              y: -10,
              boxShadow: plan.popular
                ? "0 0 30px rgba(199, 0, 255, 0.4)"
                : "0 0 20px rgba(0, 212, 255, 0.2)",
            }}
          >
            {plan.popular && (
              <motion.div
                className="absolute -top-5 left-1/2 transform -translate-x-1/2 z-10 bg-gradient-to-r from-neon-purple to-neon-pink px-6 py-2 rounded-full font-audiowide text-sm font-bold text-white shadow-lg shadow-purple-500/50 border border-neon-purple/50"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              >
                ⭐ Популярный
              </motion.div>
            )}

            <h3 className="font-orbitron font-bold text-2xl text-white mb-2">{plan.name}</h3>

            <div className="mb-6">
              <span className="font-orbitron text-4xl font-bold text-neon-purple">{plan.price}₽</span>
              <span className="font-inter text-gray-400 ml-2">/месяц</span>
            </div>

            <ul className="mb-8 space-y-3">
              {plan.features.map((feature, fidx) => (
                <motion.li
                  key={fidx}
                  className="flex items-center gap-3 font-inter text-gray-300"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: fidx * 0.05 }}
                  viewport={{ once: true }}
                >
                  <Check className="w-5 h-5 text-neon-green flex-shrink-0" />
                  {feature}
                </motion.li>
              ))}
            </ul>

            <motion.div
              className="w-full"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant={plan.popular ? "primary" : "secondary"}
                fullWidth
                large
              >
                Подключить
              </Button>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PricingCards;
