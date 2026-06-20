import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Send, Mail, MapPin, Phone, Calendar, CheckCircle, AlertCircle } from 'lucide-react';

const sessionTypes = [
  'Wedding Photography',
  'Portrait Session',
  'Family & Maternity',
  'Commercial/Editorial',
  'Travel Assignment',
  'Private Event',
];

export default function Contact() {
  const { ref, isInView } = useInView();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    sessionType: '',
    date: '',
    location: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState<'idle' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Invalid email format';
    if (!form.sessionType) newErrors.sessionType = 'Please select a session type';
    if (!form.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted('success');
    setTimeout(() => setSubmitted('idle'), 5000);
    setForm({
      name: '',
      email: '',
      phone: '',
      sessionType: '',
      date: '',
      location: '',
      message: '',
    });
  };

  const fieldBase =
    'w-full rounded-xl px-5 py-3.5 text-dark-900 dark:text-white placeholder:text-dark-400 dark:placeholder:text-dark-500 text-sm transition-all';
  const field = `${fieldBase} bg-white dark:bg-dark-900/50 border border-slate-200 dark:border-dark-700 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none`;
  const fieldError = 'border-red-500 ring-2 ring-red-500/20';

  return (
    <section id="contact" className="section-padding relative overflow-hidden bg-slate-50 dark:bg-dark-950">
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary-500/5 dark:bg-primary-500/5 rounded-full blur-[150px]" />
      <div className="absolute top-0 left-0 w-72 h-72 bg-accent-500/5 rounded-full blur-[120px]" />

      <div ref={ref} className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-primary-600 dark:text-primary-400 font-semibold text-sm tracking-wider uppercase mb-4">
            Book a Session
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-dark-950 dark:text-white">
            Let's <span className="italic">capture</span> your story
          </h2>
          <p className="mt-4 text-dark-600 dark:text-dark-400 max-w-2xl mx-auto text-lg">
            Ready to create something beautiful together? Fill out the form below and I'll
            get back to you within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Info sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Contact Card */}
            <div className="bg-white dark:bg-dark-900/30 rounded-2xl p-7 border border-slate-100 dark:border-dark-800">
              <h3 className="text-lg font-display font-semibold text-dark-950 dark:text-white mb-6">
                Get in touch
              </h3>
              <div className="space-y-5">
                {[
                  { icon: Mail, label: 'Email', value: 'hello@elenavoss.photo' },
                  { icon: Phone, label: 'Phone', value: '+1 (503) 847-2933' },
                  { icon: MapPin, label: 'Studio', value: 'Portland, OR — Worldwide' },
                ].map((info) => (
                  <div key={info.label} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                      <info.icon size={18} className="text-primary-500" />
                    </div>
                    <div>
                      <p className="text-xs text-dark-500 dark:text-dark-500">{info.label}</p>
                      <p className="text-sm text-dark-800 dark:text-dark-200 font-medium">{info.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Availability Card */}
            <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-7 text-white">
              <Calendar size={24} className="mb-4 opacity-80" />
              <h3 className="font-display font-semibold text-lg mb-2">Current Availability</h3>
              <p className="text-white/80 text-sm leading-relaxed">
                I'm currently booking for Fall 2024 and Winter 2025 weddings.
                Limited weekend dates available.
              </p>
              <p className="mt-4 text-sm font-medium text-white/90">
                Response time: Within 24 hours
              </p>
            </div>

            {/* Process Card */}
            <div className="bg-white dark:bg-dark-900/30 rounded-2xl p-7 border border-slate-100 dark:border-dark-800">
              <h3 className="font-display font-semibold text-dark-950 dark:text-white mb-4">
                Booking Process
              </h3>
              <ol className="space-y-3 text-sm text-dark-600 dark:text-dark-400">
                <li className="flex gap-3"><strong className="text-primary-600">1.</strong> Submit inquiry</li>
                <li className="flex gap-3"><strong className="text-primary-600">2.</strong> Custom quote (24-48 hrs)</li>
                <li className="flex gap-3"><strong className="text-primary-600">3.</strong> Consultation call</li>
                <li className="flex gap-3"><strong className="text-primary-600">4.</strong> Secure date with deposit</li>
              </ol>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="bg-white dark:bg-dark-900/30 rounded-2xl p-7 md:p-10 border border-slate-100 dark:border-dark-800 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                    Your name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="John Smith"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={`${field} ${errors.name ? fieldError : ''}`}
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                    Email address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={`${field} ${errors.email ? fieldError : ''}`}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                    Phone number
                  </label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={field}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                    Preferred location
                  </label>
                  <input
                    type="text"
                    placeholder="City, State"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className={field}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                    Session type <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={form.sessionType}
                    onChange={(e) => setForm({ ...form, sessionType: e.target.value })}
                    className={`${field} ${errors.sessionType ? fieldError : ''} appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg%20xmlns%3d%22http%3a%2f%2fwww.w3.org%2f2000%2fsvg%22%20viewBox%3d%220%200%2020%2020%22%20fill%3d%22%236b7280%22%3e%3cpath%20d%3d%22M5.293%207.293a1%201%200%20011.414%200L10%2010.586l3.293-3.293a1%201%200%20111.414%201.414l-4%204a1%201%200%2001-1.414%200l-4-4a1%201%200%20010-1.414z%22%2f%3e%3c%2fsvg%3e')] bg-no-repeat bg-[right_1rem_center] bg-[length:1.25rem]`}
                  >
                    <option value="">Select session type</option>
                    {sessionTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                  {errors.sessionType && <p className="text-red-500 text-xs mt-1">{errors.sessionType}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                    Preferred date
                  </label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className={field}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                  Tell me about your vision <span className="text-red-500">*</span>
                </label>
                <textarea
                  placeholder="Describe your event, vision, or any questions you have..."
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`${field} ${errors.message ? fieldError : ''} resize-none`}
                />
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                <button
                  type="submit"
                  disabled={submitted === 'success'}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary-500 text-white font-medium hover:bg-primary-600 transition-all shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-0.5 flex items-center justify-center gap-2 disabled:opacity-80 disabled:cursor-not-allowed disabled:translate-y-0"
                >
                  {submitted === 'success' ? (
                    <>
                      <CheckCircle size={18} />
                      Inquiry Sent
                    </>
                  ) : (
                    <>
                      Send Inquiry
                      <Send size={16} />
                    </>
                  )}
                </button>

                <AnimatePresence>
                  {submitted === 'success' && (
                    <motion.p
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-accent-600 dark:text-accent-400 text-sm flex items-center gap-2"
                    >
                      <CheckCircle size={16} />
                      Thank you! I'll be in touch within 24 hours.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
