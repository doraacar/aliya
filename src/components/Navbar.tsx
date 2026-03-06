import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const navItems = [
  { name: 'Anasayfa', href: '#hero' },
  { name: 'Hizmetlerimiz', href: '#services' },
  { name: 'Galeri', href: '#gallery' },
  { name: 'Hakkımızda', href: '#about' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.98)']
  );
  const boxShadow = useTransform(
    scrollY,
    [0, 100],
    ['0 0 0 rgba(0, 0, 0, 0)', '0 4px 20px rgba(0, 0, 0, 0.1)']
  );

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'services', 'gallery', 'about'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);

    if (element) {
      const offsetTop = element.offsetTop;
      window.scrollTo({
        top: targetId === 'hero' ? 0 : offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/905016919294?text=Merhaba,%20randevu%20almak%20istiyorum.', '_blank');
  };

  return (
    <motion.nav
      style={{ backgroundColor, boxShadow }}
      className="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <motion.a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="font-playfair text-2xl font-bold text-charcoal-900 hover:text-rose-gold-600 transition-colors duration-300"
          >
            Nails By Aliya
          </motion.a>

          <div className="hidden md:flex items-center space-x-8 absolute left-1/2 transform -translate-x-1/2">
            {navItems.map((item, index) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`font-inter font-medium transition-colors duration-300 relative ${
                    isActive ? 'text-rose-gold-600' : 'text-charcoal-700 hover:text-rose-gold-600'
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeSection"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-rose-gold-600"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </motion.a>
              );
            })}
          </div>

          <motion.button
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleWhatsAppClick}
            className="hidden md:block bg-gradient-to-r from-rose-gold-500 to-rose-gold-600 text-white px-6 py-2 rounded-full font-inter font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-300"
          >
            Randevu Al
          </motion.button>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="md:hidden flex flex-col space-y-1.5 group"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="w-6 h-0.5 bg-charcoal-900 group-hover:bg-rose-gold-600 transition-colors duration-300" />
            <span className="w-6 h-0.5 bg-charcoal-900 group-hover:bg-rose-gold-600 transition-colors duration-300" />
            <span className="w-6 h-0.5 bg-charcoal-900 group-hover:bg-rose-gold-600 transition-colors duration-300" />
          </motion.button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden bg-white"
            >
              <div className="py-4 space-y-3 border-t border-charcoal-200 px-6">
                {navItems.map((item) => {
                  const isActive = activeSection === item.href.replace('#', '');
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => {
                        handleNavClick(e, item.href);
                        setMobileMenuOpen(false);
                      }}
                      className={`block font-inter font-medium py-2 transition-colors duration-300 ${
                        isActive ? 'text-rose-gold-600' : 'text-charcoal-700 hover:text-rose-gold-600'
                      }`}
                    >
                      {item.name}
                    </a>
                  );
                })}
                <button
                  onClick={handleWhatsAppClick}
                  className="w-full bg-gradient-to-r from-rose-gold-500 to-rose-gold-600 text-white px-6 py-2 rounded-full font-inter font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-300"
                >
                  Randevu Al
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
