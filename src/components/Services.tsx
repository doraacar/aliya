import { motion } from 'framer-motion';
import { Sparkles, Palette, Brush, Heart } from 'lucide-react';

const services = [
  {
    icon: Sparkles,
    title: 'Protez Tırnak',
    description: 'Doğal görünümlü, uzun ömürlü protez tırnak uygulamaları. Özel tasarım seçenekleriyle kişiselleştirilmiş çözümler.',
    price: '₺500 - ₺800',
    gradient: 'from-rose-gold-400 to-rose-gold-600',
  },
  {
    icon: Palette,
    title: 'Kalıcı Oje',
    description: 'Premium kalitede kalıcı oje uygulamaları. 3 hafta boyunca parlak ve kusursuz görünüm garantisi.',
    price: '₺250 - ₺400',
    gradient: 'from-rose-gold-500 to-rose-gold-700',
  },
  {
    icon: Brush,
    title: 'Nail Art',
    description: 'El işçiliğiyle hazırlanan benzersiz nail art tasarımları. Swarovski taşlar ve özel dekorasyonlar.',
    price: '₺300 - ₺1000',
    gradient: 'from-rose-gold-600 to-rose-gold-800',
  },
  {
    icon: Heart,
    title: 'Manikür & Pedikür',
    description: 'Profesyonel el ve ayak bakımı hizmetleri. Spa deneyimi eşliğinde rahatlama ve güzellik.',
    price: '₺200 - ₺350',
    gradient: 'from-rose-gold-500 to-rose-gold-700',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal-900 mb-4">
            Hizmetlerimiz
          </h2>
          <p className="font-inter text-lg text-charcoal-600 max-w-2xl mx-auto">
            Size özel hazırlanan lüks tırnak bakım ve tasarım hizmetlerimizi keşfedin
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="group relative"
              >
                <div className="bg-gradient-to-br from-cream-50 to-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-cream-200 h-full flex flex-col">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="font-playfair text-2xl font-bold text-charcoal-900 mb-3">
                    {service.title}
                  </h3>

                  <p className="font-inter text-charcoal-600 leading-relaxed mb-6 flex-grow">
                    {service.description}
                  </p>

                  <div className="pt-4 border-t border-cream-200">
                    <p className="font-inter font-semibold text-rose-gold-600 text-lg">
                      {service.price}
                    </p>
                  </div>
                </div>

                <motion.div
                  className="absolute inset-0 rounded-3xl bg-gradient-to-br from-rose-gold-500/20 to-rose-gold-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"
                  style={{ filter: 'blur(20px)', transform: 'scale(0.95)' }}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
