import { motion } from 'framer-motion';
import { MapPin, Phone, Instagram, Facebook, Mail, Clock } from 'lucide-react';

export default function Footer() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/905016919294?text=Merhaba,%20randevu%20almak%20istiyorum.', '_blank');
  };

  return (
    <footer className="bg-gradient-to-br from-charcoal-900 via-charcoal-800 to-charcoal-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-playfair text-3xl font-bold text-rose-gold-400 mb-4">
              Nails By Aliya
            </h3>
            <p className="font-inter text-cream-200 leading-relaxed">
              Isparta'nın en şık tırnak tasarımları ve profesyonel bakım hizmetleri.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-inter font-semibold text-lg mb-4 text-rose-gold-400">
              İletişim
            </h4>
            <div className="space-y-3">
              <a
                href="tel:+905016919294"
                className="flex items-center space-x-3 text-cream-200 hover:text-rose-gold-400 transition-colors duration-300"
              >
                <Phone className="w-5 h-5" />
                <span className="font-inter">+90 501 691 92 94</span>
              </a>
              <a
                href="mailto:info@nailsbyaliya.com"
                className="flex items-center space-x-3 text-cream-200 hover:text-rose-gold-400 transition-colors duration-300"
              >
                <Mail className="w-5 h-5" />
                <span className="font-inter">info@nailsbyaliya.com</span>
              </a>
              <div className="flex items-start space-x-3 text-cream-200">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-1" />
                <span className="font-inter">Isparta, Türkiye</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-inter font-semibold text-lg mb-4 text-rose-gold-400">
              Çalışma Saatleri
            </h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 text-cream-200">
                <Clock className="w-5 h-5 flex-shrink-0 mt-1" />
                <div className="font-inter">
                  <p>Pazartesi - Cumartesi</p>
                  <p className="text-sm text-cream-300">09:00 - 19:00</p>
                  <p className="mt-2">Pazar</p>
                  <p className="text-sm text-cream-300">Kapalı</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="font-inter font-semibold text-lg mb-4 text-rose-gold-400">
              Sosyal Medya
            </h4>
            <div className="flex space-x-4">
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-gold-500 to-rose-gold-600 flex items-center justify-center hover:shadow-lg hover:shadow-rose-gold-500/50 transition-all duration-300"
              >
                <Instagram className="w-6 h-6" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-gold-500 to-rose-gold-600 flex items-center justify-center hover:shadow-lg hover:shadow-rose-gold-500/50 transition-all duration-300"
              >
                <Facebook className="w-6 h-6" />
              </motion.a>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleWhatsAppClick}
              className="mt-6 bg-gradient-to-r from-rose-gold-500 to-rose-gold-600 text-white px-6 py-3 rounded-full font-inter font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-300 w-full"
            >
              WhatsApp ile Randevu Al
            </motion.button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-charcoal-700 pt-8 text-center"
        >
          <p className="font-inter text-cream-300 text-sm">
            &copy; {new Date().getFullYear()} Nails By Aliya. Tüm hakları saklıdır.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
