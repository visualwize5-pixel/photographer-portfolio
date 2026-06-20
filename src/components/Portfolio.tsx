import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Eye, X, ChevronLeft, ChevronRight } from 'lucide-react';

const categories = ['All', 'Weddings', 'Portraits', 'Travel', 'Family'];

const projects = [
  {
    title: 'Sarah & James',
    category: 'Weddings',
    image: 'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Napa Valley vineyard wedding',
    images: [
      'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1024248/pexels-photo-1024248.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
  },
  {
    title: 'Editorial: Vogue Living',
    category: 'Portraits',
    image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'High-fashion editorial spread',
    images: [
      'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
  },
  {
    title: 'Kyoto, Japan',
    category: 'Travel',
    image: 'https://images.pexels.com/photos/1493113/pexels-photo-1493113.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Documentary series in rural Japan',
    images: [
      'https://images.pexels.com/photos/1493113/pexels-photo-1493113.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1757260/pexels-photo-1757260.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
  },
  {
    title: 'Michael & Emma',
    category: 'Weddings',
    image: 'https://images.pexels.com/photos/1024248/pexels-photo-1024248.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Big Sur coastal ceremony',
    images: [
      'https://images.pexels.com/photos/1024248/pexels-photo-1024248.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
  },
  {
    title: 'The Miller Family',
    category: 'Family',
    image: 'https://images.pexels.com/photos/1128318/pexels-photo-1128318.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Autumn session in Central Park',
    images: [
      'https://images.pexels.com/photos/1128318/pexels-photo-1128318.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1648296/pexels-photo-1648296.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
  },
  {
    title: 'Morocco',
    category: 'Travel',
    image: 'https://images.pexels.com/photos/1757260/pexels-photo-1757260.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Market scenes from Marrakech',
    images: [
      'https://images.pexels.com/photos/1757260/pexels-photo-1757260.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
  },
  {
    title: 'Corporate Portraits',
    category: 'Portraits',
    image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Fortune 500 executive series',
    images: [
      'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
  },
  {
    title: 'Baby Oliver',
    category: 'Family',
    image: 'https://images.pexels.com/photos/1648296/pexels-photo-1648296.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Newborn sunrise session',
    images: [
      'https://images.pexels.com/photos/1648296/pexels-photo-1648296.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
  },
  {
    title: 'Jessica & David',
    category: 'Weddings',
    image: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Chicago ballroom reception',
    images: [
      'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
  },
];

export default function Portfolio() {
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState<{ project: typeof projects[0]; imageIndex: number } | null>(null);
  const { ref, isInView } = useInView();

  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active);

  const navigateLightbox = (dir: 'prev' | 'next') => {
    if (!lightbox) return;
    const total = lightbox.project.images.length;
    const nextIndex = dir === 'next'
      ? (lightbox.imageIndex + 1) % total
      : (lightbox.imageIndex - 1 + total) % total;
    setLightbox({ ...lightbox, imageIndex: nextIndex });
  };

  return (
    <section id="portfolio" className="section-padding relative overflow-hidden bg-slate-50 dark:bg-dark-950">
      <div ref={ref} className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-primary-600 dark:text-primary-400 font-semibold text-sm tracking-wider uppercase mb-4">
            Portfolio
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-dark-950 dark:text-white">
            Featured <span className="italic">galleries</span>
          </h2>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12"
        >
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                active === c
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                  : 'bg-white dark:bg-dark-900 text-dark-600 dark:text-dark-400 hover:bg-slate-100 dark:hover:bg-dark-800 border border-slate-200 dark:border-dark-700'
              }`}
            >
              {c}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setLightbox({ project: p, imageIndex: 0 })}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer premium-shadow"
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-dark-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                  <span className="text-primary-400 text-xs font-semibold uppercase tracking-wider mb-2">
                    {p.category}
                  </span>
                  <h3 className="text-xl font-display font-semibold text-white mb-1">{p.title}</h3>
                  <p className="text-dark-300 text-sm mb-3">{p.description}</p>
                  <div className="flex items-center gap-2 text-primary-400 text-sm font-medium">
                    View Gallery <Eye size={14} />
                  </div>
                </div>
                {/* Always-visible subtle label */}
                <div className="absolute bottom-0 left-0 right-0 px-5 py-4 bg-gradient-to-t from-dark-950/60 to-transparent group-hover:opacity-0 transition-opacity">
                  <p className="text-white font-medium truncate">{p.title}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-dark-950/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-label="Close"
            >
              <X size={24} />
            </button>

            {lightbox.project.images.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); navigateLightbox('prev'); }}
                  className="absolute left-4 sm:left-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                  aria-label="Previous"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); navigateLightbox('next'); }}
                  className="absolute right-4 sm:right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                  aria-label="Next"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}

            <motion.img
              key={lightbox.imageIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              src={lightbox.project.images[lightbox.imageIndex]}
              alt={lightbox.project.title}
              className="max-w-full max-h-[85vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Image counter */}
            <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 text-white/70 text-sm">
              {lightbox.imageIndex + 1} / {lightbox.project.images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
