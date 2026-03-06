import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/905016919294?text=Merhaba,%20randevu%20almak%20istiyorum.', '_blank');
  };

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-cream-50 via-rose-gold-50 to-cream-100">
      <motion.div
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3997379/pexels-photo-3997379.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cream-50/50 to-cream-100" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex items-center justify-center mb-6"
        >
          <Sparkles className="w-8 h-8 text-rose-gold-400 mr-3" />
          <span className="text-rose-gold-600 font-inter font-medium text-sm tracking-widest uppercase">
            Nails By Aliya
          </span>
          <Sparkles className="w-8 h-8 text-rose-gold-400 ml-3" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="font-playfair text-5xl md:text-7xl lg:text-8xl font-bold text-charcoal-900 mb-6 leading-tight"
        >
          Isparta'nın En Şık<br />
          <span className="text-rose-gold-500">Tırnak Tasarımları</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="font-inter text-lg md:text-xl text-charcoal-600 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Profesyonel tırnak bakımı ve sanat. Her detayda mükemmellik,
          hijyen standartlarında üstün kalite.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(204, 125, 102, 0.3)" }}
            whileTap={{ scale: 0.95 }}
            onClick={handleWhatsAppClick}
            className="bg-gradient-to-r from-rose-gold-500 to-rose-gold-600 text-white px-10 py-4 rounded-full font-inter font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            Hemen Randevu Al
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.preventDefault();
              const element = document.getElementById('gallery');
              if (element) {
                const offsetTop = element.offsetTop;
                window.scrollTo({
                  top: offsetTop - 80,
                  behavior: 'smooth',
                });
              }
            }}
            className="bg-white text-charcoal-900 px-10 py-4 rounded-full font-inter font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-charcoal-100"
          >
            Çalışmalarımızı Keşfedin
          </motion.button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-charcoal-300 rounded-full flex items-start justify-center p-2"
        >
          <motion.div className="w-1.5 h-1.5 bg-rose-gold-500 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
