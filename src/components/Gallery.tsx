import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useState } from 'react';

const galleryImages = [
  {
    url: '/laura-chouette-t1uTqt6qhWI-unsplash.jpg',
    alt: 'Nail art design 1',
    span: 'row-span-2',
    width: 400,
    height: 400,
  },
  {
    url: '/mariia-belinska-CvwdifFKPg0-unsplash.jpg',
    alt: 'Nail art design 2',
    span: 'row-span-1',
    width: 400,
    height: 200,
  },
  {
    url: '/maria-sime-TektrjjZ8hc-unsplash.jpg',
    alt: 'Nail art design 3',
    span: 'row-span-1',
    width: 400,
    height: 200,
  },
  {
    url: '/julee-juu-HnhhJAat9Eg-unsplash.jpg',
    alt: 'Nail art design 4',
    span: 'row-span-2',
    width: 400,
    height: 400,
  },
  {
    url: '/jodene-isakowitz-hvqHtZqNMeI-unsplash.jpg',
    alt: 'Nail art design 5',
    span: 'row-span-1',
    width: 400,
    height: 200,
  },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-24 px-6 bg-gradient-to-b from-cream-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.4 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal-900 mb-4">
            Galeri
          </h2>
          <p className="font-inter text-lg text-charcoal-600 max-w-2xl mx-auto">
            Son çalışmalarımızdan örnekler ve müşterilerimizin güzel tırnakları
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className={`${image.span} relative overflow-hidden rounded-2xl cursor-pointer group`}
              style={{ willChange: 'opacity' }}
              onClick={() => setSelectedImage(image.url)}
            >
              <img
                src={image.url}
                alt={image.alt}
                width={image.width}
                height={image.height}
                className="w-full h-full object-cover"
                style={{ transform: 'translateZ(0)' }}
                loading="lazy"
                decoding="async"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ willChange: 'opacity' }}
              />
              <div
                className="absolute inset-0 bg-rose-gold-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ willChange: 'opacity' }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-charcoal-900/95 z-50 flex items-center justify-center p-4 cursor-pointer backdrop-blur-sm"
            style={{ willChange: 'opacity' }}
          >
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-rose-gold-500 hover:text-white transition-colors duration-300 z-10"
            >
              <X className="w-6 h-6" />
            </motion.button>

            <motion.img
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              src={selectedImage}
              alt="Selected nail art"
              className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl"
              style={{ transform: 'translateZ(0)' }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
