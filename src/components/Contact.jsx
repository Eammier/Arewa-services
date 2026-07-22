import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '+234 800 AREWA 00',
    sub: 'Mon–Fri, 8am–6pm WAT',
    href: 'tel:+2348002739200',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@arewaservices.ng',
    sub: 'We reply within 2 hours',
    href: 'mailto:hello@arewaservices.ng',
  },
  {
    icon: MapPin,
    label: 'Office',
    value: 'Kano State, Nigeria',
    sub: 'Serving all of Northern Nigeria',
    href: 'https://maps.google.com',
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding bg-navy-soft">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-14 w-full"
        >
          <span className="inline-block bg-navy-800/10 text-navy-800 text-xs font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wider uppercase">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Contact Us
          </h2>
          <p className="text-navy-500 text-base max-w-sm mx-auto text-center">
            Have a question or need support? We'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-navy-100/60"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                <div className="w-16 h-16 bg-navy-800 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 size={32} className="text-white" />
                </div>
                <h3 className="text-navy-800 font-bold text-xl mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  Message Sent!
                </h3>
                <p className="text-navy-500 text-sm">
                  Thank you for reaching out. We'll get back to you within 2 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-navy-800 font-extrabold text-xl mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  Send a Message
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-navy-800 text-xs font-bold mb-1.5 uppercase tracking-wider">Full Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-4.5 py-3.5 bg-white border border-navy-200/85 rounded-xl text-sm text-navy-800 placeholder-navy-300 focus:outline-none focus:border-navy-800 focus:ring-1 focus:ring-navy-800 transition-all shadow-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-navy-800 text-xs font-bold mb-1.5 uppercase tracking-wider">Phone</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+234 800 000 0000"
                      className="w-full px-4.5 py-3.5 bg-white border border-navy-200/85 rounded-xl text-sm text-navy-800 placeholder-navy-300 focus:outline-none focus:border-navy-800 focus:ring-1 focus:ring-navy-800 transition-all shadow-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-navy-800 text-xs font-bold mb-1.5 uppercase tracking-wider">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full px-4.5 py-3.5 bg-white border border-navy-200/85 rounded-xl text-sm text-navy-800 placeholder-navy-300 focus:outline-none focus:border-navy-800 focus:ring-1 focus:ring-navy-800 transition-all shadow-sm"
                  />
                </div>
                <div>
                  <label className="block text-navy-800 text-xs font-bold mb-1.5 uppercase tracking-wider">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can we help you?"
                    className="w-full px-4.5 py-3.5 bg-white border border-navy-200/85 rounded-xl text-sm text-navy-800 placeholder-navy-300 focus:outline-none focus:border-navy-800 focus:ring-1 focus:ring-navy-800 transition-all shadow-sm resize-none"
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-2 bg-navy-800 text-white py-4.5 rounded-2xl font-bold text-sm hover:bg-navy-700 hover:shadow-xl hover:shadow-navy-800/20 transition-all duration-300 shadow-lg shadow-navy-800/15"
                >
                  <Send size={16} />
                  Send Message
                </motion.button>
              </form>
            )}
          </motion.div>

          {/* Right side: Contact Info + Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-5"
          >
            {/* Contact info cards */}
            {contactInfo.map((info, i) => {
              const Icon = info.icon;
              return (
                <a
                  key={i}
                  href={info.href}
                  target={info.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex flex-col items-center text-center gap-3.5 bg-white rounded-2xl p-6 border border-navy-100/70 shadow-sm hover:shadow-md hover:border-navy-200 transition-all group"
                >
                  <div className="w-12 h-12 bg-navy-800 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-navy-700 transition-colors mx-auto">
                    <Icon size={20} className="text-white" />
                  </div>
                  <div>
                    <div className="text-navy-400 text-[10px] font-bold uppercase tracking-wider mb-1">{info.label}</div>
                    <div className="text-navy-800 font-extrabold text-sm mb-0.5" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {info.value}
                    </div>
                    <div className="text-navy-400 text-xs font-light">{info.sub}</div>
                  </div>
                </a>
              );
            })}

            {/* Map placeholder */}
            <div className="flex-1 bg-navy-50 rounded-3xl border border-navy-100 overflow-hidden min-h-48 relative">
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-navy-800 rounded-2xl flex items-center justify-center mb-3">
                  <MapPin size={28} className="text-white" />
                </div>
                <div className="text-navy-700 font-bold text-sm mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  Arewa Services HQ
                </div>
                <div className="text-navy-400 text-xs">Kano, Northern Nigeria</div>
                <a
                  href="https://maps.google.com/?q=Kano+Nigeria"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 text-navy-800 font-semibold text-xs underline underline-offset-2 hover:text-navy-600 transition-colors"
                >
                  Open in Google Maps →
                </a>
              </div>
              {/* Grid pattern */}
              <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#08275B" strokeWidth="1"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
