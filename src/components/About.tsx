import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Award, Camera, Heart, Calendar } from 'lucide-react';

const stats = [
  { icon: Camera, label: 'Photos Captured', value: '10,000+' },
  { icon: Heart, label: 'Happy Couples', value: '250+' },
  { icon: Award, label: 'Industry Awards', value: '15' },
  { icon: Calendar, label: 'Years Experience', value: '12+' },
];

export default function About() {
  const { ref, isInView } = useInView();

  return (
    <section id="about" className="section-padding relative overflow-hidden bg-slate-50 dark:bg-dark-950">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/5 dark:bg-primary-500/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent-500/5 rounded-full blur-[120px]" />

      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Images Grid */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              {/* Main large image */}
              <div className="col-span-2 relative aspect-[4/3] rounded-3xl overflow-hidden premium-shadow">
                <img
                  src="https://images.pexels.com/photos/339093/pexels-photo-339093.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Elena Voss at work"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950/40 via-transparent to-transparent" />
              </div>

              {/* Smaller images */}
              <div className="relative aspect-square rounded-2xl overflow-hidden premium-shadow">
                <img
                  src="https://images.pexels.com/photos/1271459/pexels-photo-1271459.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Wedding photography"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative aspect-square rounded-2xl overflow-hidden premium-shadow">
                <img
                  src="https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Portrait photography"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Floating accent card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -bottom-6 -right-6 md:-right-10 bg-white dark:bg-dark-900 rounded-2xl p-5 shadow-2xl border border-slate-100 dark:border-dark-800"
            >
              <p className="text-4xl font-display font-bold gradient-text">12+</p>
              <p className="text-sm text-dark-600 dark:text-dark-400 mt-1">Years Behind the Lens</p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-primary-600 dark:text-primary-400 font-semibold text-sm tracking-wider uppercase mb-4"
            >
              About Me
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-dark-950 dark:text-white leading-tight"
            >
              Every frame tells a
              <br />
              <span className="italic">story</span> worth keeping
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg text-dark-600 dark:text-dark-400 leading-relaxed"
            >
              With over a decade of experience, I've dedicated my career to capturing
              life's most precious moments. From intimate weddings to breathtaking
              travel destinations, I bring a blend of documentary authenticity and
              fine art sensibility to every shot.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-4 text-dark-600 dark:text-dark-500 leading-relaxed"
            >
              My philosophy is simple: photography should make you feel. Whether it's
              the quiet emotion of a bride seeing herself in the mirror, or the raw
              energy of a couple laughing together — these are the moments that
              matter most.
            </motion.p>

            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="bg-white dark:bg-dark-900/50 rounded-xl p-4 text-center border border-slate-100 dark:border-dark-800 hover:border-primary-500/30 dark:hover:border-primary-500/20 transition-colors"
                >
                  <s.icon size={20} className="mx-auto text-primary-500 mb-2" />
                  <p className="text-xl font-bold text-dark-950 dark:text-white">{s.value}</p>
                  <p className="text-xs text-dark-600 dark:text-dark-500 mt-1">{s.label}</p>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-8"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary-500 text-white font-medium hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/25"
              >
                Work with Me
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
