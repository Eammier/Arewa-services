import Logo from './Logo';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Our Services', href: '#services' },
  { label: 'About Us', href: '#about' },
  { label: 'Frequently Asked Questions', href: '#faq' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const handleNav = (href) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="footer" className="bg-navy-950 text-white pt-8 pb-5 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-white/10">

          {/* Brand & Description Column */}
          <div className="space-y-2">
            <Logo textColor="#ffffff" />
            <p className="text-white/60 text-xs leading-relaxed max-w-sm font-light">
              Connecting everyday clients with verified, skilled artisans and professional service providers across Katsina State and Northern Nigeria. Fast, free, and direct.
            </p>

            <div className="space-y-1.5 pt-1">
              <a
                href="tel:+2348133870032"
                className="flex items-center gap-2.5 text-white/80 text-xs hover:text-white transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-white">
                  <Phone size={13} />
                </div>
                08133870032 (+234 813 387 0032)
              </a>

              <a
                href="mailto:eammier@gmail.com"
                className="flex items-center gap-2.5 text-white/80 text-xs hover:text-white transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-white">
                  <Mail size={13} />
                </div>
                eammier@gmail.com
              </a>

              <div className="flex items-center gap-2.5 text-white/80 text-xs">
                <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-white">
                  <MapPin size={13} />
                </div>
                Katsina State, Nigeria
              </div>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-white font-extrabold text-xs tracking-widest uppercase mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Quick Links
            </h4>
            <ul className="space-y-1.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-white/70 text-xs hover:text-white transition-all text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/50">
          <p>© {year} Arewa Services. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Based in Katsina State, Nigeria</span>
            <Heart size={12} className="text-white fill-white inline ml-1" />
          </div>
        </div>

      </div>
    </footer>
  );
}
