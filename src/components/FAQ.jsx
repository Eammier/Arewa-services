import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, MessageSquare, Phone } from 'lucide-react';

const faqs = [
  {
    q: 'How do I find and contact a service provider?',
    a: 'You can explore our "Our Services" section to see available service categories. Contact our team directly via phone call or WhatsApp at 08133870032 to request services or get matched with a verified local professional.',
  },
  {
    q: 'Is Arewa Services free for customers and service providers?',
    a: 'Yes! Arewa Services is completely free for both customers and artisans. We do not charge subscription fees or hidden agency commissions.',
  },
  {
    q: 'Which locations across Katsina State & Northern Nigeria are covered?',
    a: 'We serve Katsina Metropolis, Daura, Funtua, Kankia, Malumfashi, Dutsin-Ma, Kano, Kaduna, Abuja, and surrounding areas across Northern Nigeria.',
  },
];

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
        open
          ? 'border-navy-800 bg-navy-50/50 shadow-md'
          : 'border-navy-100 bg-white hover:border-navy-300 hover:bg-navy-50/20'
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left text-navy-900 transition-colors focus:outline-none cursor-pointer"
      >
        <span className="font-extrabold text-sm sm:text-base text-navy-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
          {faq.q}
        </span>
        <div className={`p-1 rounded-full transition-transform duration-300 ${open ? 'rotate-180 bg-navy-800 text-white' : 'text-navy-500 bg-navy-50'}`}>
          <ChevronDown size={18} />
        </div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-6 py-5 text-navy-700/80 text-xs sm:text-sm leading-relaxed border-t border-navy-100 font-light bg-white">
              {faq.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="section-padding bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-navy-800 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-4 tracking-widest uppercase shadow-md shadow-navy-800/10">
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 mb-4 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Got Questions? We Have Answers.
          </h2>
          <p className="text-navy-600/80 text-base sm:text-lg font-light leading-relaxed max-w-xl mx-auto">
            Key answers to common questions about using Arewa Services in Katsina State.
          </p>
        </motion.div>

        {/* Reduced FAQ List (3 Items) */}
        <div className="space-y-4 mb-12">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>

        {/* Still Have Questions Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-navy-950 text-white rounded-3xl p-8 text-center border border-white/10 shadow-2xl flex flex-col items-center"
        >
          <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white mb-4">
            <HelpCircle size={24} />
          </div>
          <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Still Have Questions?
          </h3>
          <p className="text-white/70 text-xs sm:text-sm max-w-md mx-auto mb-6 font-light">
            Our team in Katsina State is available 24/7 to assist you. Contact us directly via WhatsApp or Phone call.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="https://wa.me/2348133870032?text=Hello%20Arewa%20Services%20Support"
              target="_blank"
              rel="noreferrer"
              className="bg-white text-navy-950 hover:bg-navy-50 px-6 py-3 rounded-xl font-bold text-xs shadow-lg flex items-center gap-2 transition-colors"
            >
              <MessageSquare size={16} />
              Chat on WhatsApp (08133870032)
            </a>
            <a
              href="tel:+2348133870032"
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-6 py-3 rounded-xl font-bold text-xs flex items-center gap-2 transition-colors"
            >
              <Phone size={16} />
              Call 08133870032
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
