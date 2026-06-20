import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Heart, Users, MapPin, Baby, Briefcase, Sparkles } from 'lucide-react';

const services = [
  {
    icon: Heart,
    title: 'Wedding Photography',
    description:
      'Capturing the magic of your special day with a blend of candid moments and elegant portraits.',
    features: ['Full day coverage', 'Engagement session', 'Printed album'],
    price: 'from $3,500',
  },
  {
    icon: Users,
    title: 'Portrait Sessions',
    description:
      'Professional portraits that showcase your personality — from corporate headshots to editorial fashion.',
    features: ['1-2 hour session', 'Multiple looks', '20+ edited photos'],
    price: 'from $450',
  },
  {
    icon: MapPin,
    title: 'Travel Photography',
    description:
      "Documenting adventures and destinations with a storyteller's eye that transports you back.",
    features: ['Destination packages', 'Multi-day coverage', 'Drone footage'],
    price: 'from $2,000',
  },
  {
    icon: Baby,
    title: 'Family & Maternity',
    description:
      'Cherishing the bonds that matter most — maternity shoots, newborns, and family portraits.',
    features: ['In-home sessions', 'Outdoor locations', 'Props included'],
    price: 'from $350',
  },
  {
    icon: Briefcase,
    title: 'Commercial & Editorial',
    description:
      'High-impact imagery for brands, magazines, and campaigns that communicate your vision.',
    features: ['Brand partnerships', 'Product photography', 'Event coverage'],
    price: 'Custom quote',
  },
  {
    icon: Sparkles,
    title: 'Private Events',
    description:
      'Milestone celebrations, anniversaries, and private gatherings with discretion and artistry.',
    features: ['Flexible hours', 'Multiple photographers', 'Same-day edits'],
    price: 'from $800',
  },
];

export default function Services() {
  const { ref, isInView } = useInView();

  return (
    <section id="services" className="section-padding relative overflow-hidden bg-white dark:bg-dark-950">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-500/5 dark:bg-accent-500/5 rounded-full blur-[120px]" />

      <div ref={ref} className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-primary-600 dark:text-primary-400 font-semibold text-sm tracking-wider uppercase mb-4">
            Services
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-dark-950 dark:text-white">
            Photography <span className="italic">crafted</span> for you
          </h2>
          <p className="mt-4 text-dark-600 dark:text-dark-400 max-w-2xl mx-auto text-lg">
            From intimate portraits to grand celebrations, I offer personalized sessions
            tailored to capture your unique story.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative bg-slate-50 dark:bg-dark-900/30 rounded-2xl p-7 lg:p-8 border border-slate-100 dark:border-dark-800 hover:border-primary-500/30 dark:hover:border-primary-500/20 hover:shadow-xl hover:shadow-primary-500/5 transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform shadow-lg shadow-primary-500/20">
                <s.icon size={24} className="text-white" />
              </div>

              <h3 className="text-xl font-display font-semibold text-dark-950 dark:text-white mb-2">
                {s.title}
              </h3>
              <p className="text-dark-600 dark:text-dark-400 leading-relaxed text-sm mb-4">
                {s.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-dark-500 dark:text-dark-500">
                    <span className="w-1 h-1 rounded-full bg-primary-500" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-dark-800">
                <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
                  {s.price}
                </span>
                <a
                  href="#contact"
                  className="text-xs font-medium text-dark-600 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors flex items-center gap-1"
                >
                  Learn more <span>&rarr;</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
