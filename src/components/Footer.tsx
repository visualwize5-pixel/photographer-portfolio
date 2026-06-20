import { Camera, ArrowUp, Instagram, Facebook, Mail } from 'lucide-react';

const footerLinks = [
  {
    heading: 'Navigation',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Services', href: '#services' },
      { label: 'Portfolio', href: '#portfolio' },
      { label: 'Testimonials', href: '#testimonials' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    heading: 'Services',
    links: [
      { label: 'Wedding Photography', href: '#services' },
      { label: 'Portrait Sessions', href: '#services' },
      { label: 'Family & Maternity', href: '#services' },
      { label: 'Commercial', href: '#services' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Investment Guide', href: '#' },
      { label: 'Client Portal', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'FAQ', href: '#' },
    ],
  },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-white dark:bg-dark-950 border-t border-slate-100 dark:border-dark-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="inline-flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white shadow-lg shadow-primary-500/25">
                <Camera size={18} />
              </div>
              <span className="text-xl font-display font-semibold text-dark-950 dark:text-white tracking-tight">
                Elena<span className="text-primary-500">Voss</span>
              </span>
            </a>
            <p className="text-dark-600 dark:text-dark-400 text-sm leading-relaxed max-w-xs mb-6">
              Award-winning photographer capturing life's most precious moments with artistry and elegance.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              {[
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: Mail, href: '#', label: 'Email' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-slate-100 dark:bg-dark-800 flex items-center justify-center text-dark-600 dark:text-dark-400 hover:bg-primary-500 hover:text-white transition-all"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Link groups */}
          {footerLinks.map((group) => (
            <div key={group.heading}>
              <h4 className="font-display font-semibold text-dark-950 dark:text-white mb-4">
                {group.heading}
              </h4>
              <ul className="space-y-2.5">
                {group.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-dark-600 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-slate-100 dark:border-dark-800 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-sm text-dark-500 dark:text-dark-500 text-center sm:text-left">
            &copy; {new Date().getFullYear()} Elena Voss Photography. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-dark-500 hover:text-dark-700 dark:hover:text-dark-300 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-dark-500 hover:text-dark-700 dark:hover:text-dark-300 transition-colors">
              Terms of Service
            </a>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full bg-primary-500 flex items-center justify-center text-white hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/25"
              aria-label="Scroll to top"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
