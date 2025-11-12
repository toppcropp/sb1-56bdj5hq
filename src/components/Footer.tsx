import { Link } from 'react-router-dom';
import { Github, Twitter, Send, Youtube } from 'lucide-react';

export function Footer() {
  const footerLinks = {
    product: [
      { name: 'Возможности', href: '#features' },
      { name: 'Примеры работ', href: '#examples' },
      { name: 'Тарифы', href: '#pricing' },
      { name: 'Документация', href: '#' },
    ],
    company: [
      { name: 'О нас', href: '#' },
      { name: 'Блог', href: '#' },
      { name: 'Карьера', href: '#' },
      { name: 'Пресса', href: '#' },
    ],
    support: [
      { name: 'База знаний', href: '#' },
      { name: 'Поддержка', href: '#support' },
      { name: 'API', href: '#' },
      { name: 'Статус', href: '#' },
    ],
    legal: [
      { name: 'Условия использования', href: '#' },
      { name: 'Политика конфиденциальности', href: '#' },
      { name: 'Cookie', href: '#' },
      { name: 'Лицензии', href: '#' },
    ],
  };

  const socials = [
    { icon: Github, href: '#', color: 'hover:text-neon-purple' },
    { icon: Twitter, href: '#', color: 'hover:text-neon-cyan' },
    { icon: Send, href: '#', color: 'hover:text-neon-pink' },
    { icon: Youtube, href: '#', color: 'hover:text-neon-green' },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-surface to-black border-t-2 border-neon-purple/30">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-purple to-transparent animate-pulse-glow" />

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <h2 className="text-2xl font-display font-bold text-neon-purple neon-text-purple glitch" data-text="NEURALHUB">
                NEURALHUB
              </h2>
            </Link>
            <p className="text-text-secondary text-sm mb-6">
              Киберпанк-сайты для вашего бизнеса нового поколения
            </p>
            <div className="flex items-center gap-4">
              {socials.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className={`text-text-secondary ${social.color} transition-colors duration-300`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-neon-purple font-semibold mb-4 tracking-wider">ПРОДУКТ</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-text-secondary hover:text-neon-cyan transition-colors duration-300 text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-neon-purple font-semibold mb-4 tracking-wider">КОМПАНИЯ</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-text-secondary hover:text-neon-cyan transition-colors duration-300 text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-neon-purple font-semibold mb-4 tracking-wider">ПОДДЕРЖКА</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-text-secondary hover:text-neon-cyan transition-colors duration-300 text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-neon-purple font-semibold mb-4 tracking-wider">ПРАВОВАЯ ИНФОРМАЦИЯ</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-text-secondary hover:text-neon-cyan transition-colors duration-300 text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-neon-purple/20 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-text-secondary text-sm">
              © 2025 NeuralHub. Создано в киберпространстве
            </p>
            <div className="overflow-hidden">
              <p className="text-neon-cyan text-xs font-mono whitespace-nowrap animate-pulse">
                SYSTEM ONLINE • ALL CONNECTIONS ACTIVE • NEURAL NETWORK OPERATIONAL
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
