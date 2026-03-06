import { motion } from 'framer-motion';
import { Shield, Award, Heart, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Hijyen Garantisi',
    description: 'Tüm ekipmanlarımız sterilize edilir ve tek kullanımlık malzemeler kullanılır.',
  },
  {
    icon: Award,
    title: 'Profesyonel Deneyim',
    description: 'Yılların getirdiği tecrübe ve sürekli gelişen tekniklerle hizmetinizdeyiz.',
  },
  {
    icon: Heart,
    title: 'Özenli Hizmet',
    description: 'Her müşterimize özel ilgi gösterir ve beklentilerin üzerinde hizmet sunarız.',
  },
  {
    icon: Sparkles,
    title: 'Premium Ürünler',
    description: 'Sadece dünya çapında tanınan ve güvenilir markaların ürünlerini kullanırız.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-rose-gold-400 to-rose-gold-600 rounded-3xl transform rotate-3" />
              <img
                src="https://images.pexels.com/photos/3997386/pexels-photo-3997386.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Nails By Aliya Studio"
                className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-charcoal-900 mb-6">
              Hakkımızda
            </h2>
            <p className="font-inter text-lg text-charcoal-600 leading-relaxed mb-6">
              Nails By Aliya olarak, Isparta'da tırnak bakımı ve tasarımı konusunda
              öncü bir stüdyoyuz. Aliya'nın yılların getirdiği deneyimi ve sanatsal
              yaklaşımı ile her müşterimize özel, unutulmaz bir deneyim sunuyoruz.
            </p>
            <p className="font-inter text-lg text-charcoal-600 leading-relaxed mb-8">
              Stüdyomuzda, hijyen ve kalite en öncelikli değerlerimizdir. Her detayda
              mükemmelliği hedefliyor, en son trend ve teknikleri takip ederek
              müşterilerimize en iyi hizmeti sunmaya devam ediyoruz.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start space-x-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-gold-400 to-rose-gold-600 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-inter font-semibold text-charcoal-900 mb-1">
                        {feature.title}
                      </h3>
                      <p className="font-inter text-sm text-charcoal-600">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
