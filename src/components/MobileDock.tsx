import { motion } from 'framer-motion';
import { Home, User, Code, Moon, Sun, Github, Instagram, Linkedin } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function MobileDock() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const theme = localStorage.getItem('theme');
    if (theme === 'light') {
      setIsDark(false);
    } else {
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    if (newIsDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const dockItems = [
    { icon: <Home size={20} />, label: 'Home', href: '#' },
    { icon: <User size={20} />, label: 'Portfolio', href: 'https://kou.sozo' },
    { icon: <Github size={20} />, label: 'GitHub', href: 'https://github.com/fk0u' },
    { icon: <Linkedin size={20} />, label: 'LinkedIn', href: 'https://linkedin.com/in/alghani' },
    { icon: <Instagram size={20} />, label: 'Instagram', href: 'https://instagram.com/kou.sozo' },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4">
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
        className="flex items-center justify-between px-6 py-3 rounded-full border border-brand-green/20 bg-brand-dark/20 backdrop-blur-xl shadow-lg shadow-brand-green/10"
      >
        {dockItems.map((item, index) => (
          <motion.a
            key={index}
            href={item.href}
            whileHover={{ scale: 1.2, y: -5 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-full text-gray-400 hover:text-brand-green transition-colors relative group"
            aria-label={item.label}
          >
            {item.icon}
            <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-brand-dark px-2 py-1 rounded text-xs text-brand-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-brand-green/20">
              {item.label}
            </span>
          </motion.a>
        ))}

        <div className="w-px h-6 bg-brand-white/10 mx-2" />

        <motion.button
          onClick={toggleTheme}
          whileHover={{ scale: 1.2, rotate: 180 }}
          whileTap={{ scale: 0.9 }}
          className="p-2 rounded-full text-brand-white hover:text-brand-green transition-colors"
          aria-label="Toggle Theme"
        >
          {isDark ? <Moon size={20} /> : <Sun size={20} />}
        </motion.button>
      </motion.div>
    </div>
  );
}
