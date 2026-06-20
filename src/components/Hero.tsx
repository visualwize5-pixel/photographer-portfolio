import { motion } from 'framer-motion';
import { ArrowDown, Award } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Wedding photography backdrop"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-950/70 via-dark-950/50 to-dark-950 dark:from-dark-950/80 dark:via-dark-950/60 dark:to-dark-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950/40 via-transparent to-dark-950/40" />
        {/* Light mode overlay */}
        <div className="absolute inset-0 bg-white/60 dark:bg-transparent" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary-500/10 dark:bg-primary-500/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent-500/10 dark:bg-accent-500/15 rounded-full blur-[120px]" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/80 dark:bg-white/5 border border-primary-500/20 dark:border-primary-500/20 backdrop-blur-sm mb-8"
        >
          <Award size={14} className="text-primary-600" />
          <span className="text-xs font-semibold text-dark-800 dark:text-primary-300 tracking-wide uppercase">
            Award-Winning Photographer
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-bold tracking-tight leading-[1.1] text-dark-950 dark:text-white text-balance"
        >
          <span className="block">Capturing</span>
          <span className="block italic gradient-text">Timeless</span>
          <span className="block">Moments</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-8 text-lg md:text-xl text-dark-700 dark:text-dark-300 max-w-2xl mx-auto leading-relaxed font-light"
        >
          Fine art photography for weddings, portraits, and life's most
          precious moments. Based in Portland, available worldwide.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#portfolio"
            className="group px-8 py-4 rounded-full bg-primary-500 text-white font-medium hover:bg-primary-600 transition-all shadow-xl shadow-primary-500/30 hover:shadow-2xl hover:shadow-primary-500/40 hover:-translate-y-0.5 flex items-center gap-2"
          >
            <span>View Gallery</span>
            <ArrowDown size={16} className="group-hover:translate-y-0.5 transition-transform" />
          </a>
          <a
            href="#contact"
            className="px-8 py-4 rounded-full bg-white/80 dark:bg-white/10 border border-dark-200 dark:border-white/10 text-dark-800 dark:text-white font-medium hover:bg-white dark:hover:bg-white/15 transition-all backdrop-blur-sm"
          >
            Book a Session
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="mt-20 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
        >
          {[
            { value: '12+', label: 'Years Experience' },
            { value: '250+', label: 'Weddings Captured' },
            { value: '15', label: 'Industry Awards' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl md:text-4xl font-display font-bold text-dark-950 dark:text-white">
                {stat.value}
              </p>
              <p className="text-xs md:text-sm text-dark-600 dark:text-dark-400 mt-1 uppercase tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-6 h-10 rounded-full border-2 border-dark-400 dark:border-dark-500 flex items-start justify-center p-1"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1.5 h-2.5 rounded-full bg-dark-400 dark:bg-dark-500"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
