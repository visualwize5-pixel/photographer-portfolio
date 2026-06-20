import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Thompson',
    role: 'Bride, Napa Valley Wedding',
    rating: 5,
    text: "Elena captured our wedding day in ways I never imagined possible. Every photo tells a story — from the quiet moments getting ready to the joy of our first dance. We didn't just get photos; we got art that will last generations.",
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    name: 'Marcus Chen',
    role: 'CEO, Chen Industries',
    rating: 5,
    text: "I've worked with many photographers for corporate events and headshots, but Elena is in a league of her own. She has an extraordinary ability to make people feel comfortable, resulting in portraits that are both professional and genuinely human.",
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    name: 'Jennifer Williams',
    role: 'Travel Editor, Wanderlust Magazine',
    rating: 5,
    text: "Elena's travel photography doesn't just document destinations — it captures their soul. The series she shot for us in Morocco was so evocative that readers wrote in saying they felt like they'd actually been there.",
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    name: 'David & Emily Rodriguez',
    role: 'Family Portrait Clients',
    rating: 5,
    text: "We were terrified of doing a family photoshoot with three young kids, but Elena was magical. She turned what could have been chaos into a fun adventure. The photos are stunning — real moments of laughter and connection.",
    avatar: 'https://images.pexels.com/photos/937481/pexels-photo-937481.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const { ref, isInView } = useInView();

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const t = testimonials[current];

  return (
    <section id="testimonials" className="section-padding relative overflow-hidden bg-white dark:bg-dark-950">
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-primary-500/5 dark:bg-primary-500/5 rounded-full blur-[120px]" />

      <div ref={ref} className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-primary-600 dark:text-primary-400 font-semibold text-sm tracking-wider uppercase mb-4">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-dark-950 dark:text-white">
            Kind words from <span className="italic">clients</span>
          </h2>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="bg-slate-50 dark:bg-dark-900/30 rounded-3xl p-8 md:p-12 lg:p-14 text-center border border-slate-100 dark:border-dark-800"
            >
              {/* Quote icon */}
              <Quote size={40} className="mx-auto text-primary-500/20 mb-6" />

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={18} className="text-primary-500 fill-primary-500" />
                ))}
              </div>

              <p className="text-lg md:text-xl lg:text-2xl text-dark-700 dark:text-dark-200 leading-relaxed max-w-3xl mx-auto italic font-light">
                "{t.text}"
              </p>

              <div className="mt-10 flex items-center justify-center gap-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-primary-500/20 shadow-lg"
                />
                <div className="text-left">
                  <p className="font-semibold text-dark-950 dark:text-white text-lg">{t.name}</p>
                  <p className="text-sm text-dark-500 dark:text-dark-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full bg-slate-100 dark:bg-dark-800 border border-slate-200 dark:border-dark-700 flex items-center justify-center text-dark-600 dark:text-dark-400 hover:bg-slate-200 dark:hover:bg-dark-700 hover:text-dark-950 dark:hover:text-white transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === current
                      ? 'bg-primary-500 w-8'
                      : 'bg-slate-300 dark:bg-dark-600 w-2 hover:bg-slate-400 dark:hover:bg-dark-500'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 rounded-full bg-slate-100 dark:bg-dark-800 border border-slate-200 dark:border-dark-700 flex items-center justify-center text-dark-600 dark:text-dark-400 hover:bg-slate-200 dark:hover:bg-dark-700 hover:text-dark-950 dark:hover:text-white transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
