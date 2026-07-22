import { motion } from 'framer-motion';
import { Search, BarChart3, MessageCircle, ArrowRight } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Search',
    description: 'Search for professionals in your location using our powerful tool. Filter by category, city, ratings, and availability.',
  },
  {
    number: '02',
    icon: BarChart3,
    title: 'Compare',
    description: 'View detailed profiles, ratings, reviews, and experience levels to make the best choice for your specific needs.',
  },
  {
    number: '03',
    icon: MessageCircle,
    title: 'Connect',
    description: 'Call directly or chat via WhatsApp with your chosen professional. Book appointments and get the job done.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="flex flex-col items-center text-center mb-16"
        >
          <span className="inline-block bg-navy-800/8 text-navy-700 text-xs font-bold px-4 py-1.5 rounded-full mb-4 tracking-widest uppercase border border-navy-200/60">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 mb-4 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Three Simple Steps
          </h2>
          <p className="text-navy-500 text-base sm:text-lg max-w-sm mx-auto text-center font-light leading-relaxed">
            Finding a trusted professional has never been easier.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-6 relative">

          {/* Connector line (desktop) */}
          <div className="hidden md:block absolute top-16 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-px bg-gradient-to-r from-navy-200 via-navy-400 to-navy-200 opacity-40" />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.15 }}
                className="relative flex flex-col items-center text-center group"
              >
                {/* Step badge */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-navy-800 text-white text-[10px] font-bold px-3 py-1 rounded-full tracking-widest z-10 shadow-md shadow-navy-800/30">
                  STEP {step.number}
                </div>

                <div className="w-full bg-white border border-navy-100/70 rounded-3xl pt-10 pb-8 px-6 sm:px-8 shadow-sm hover:shadow-xl hover:shadow-navy-800/8 hover:-translate-y-2 transition-all duration-300">
                  {/* Icon */}
                  <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-navy-800 flex items-center justify-center shadow-lg shadow-navy-800/25 group-hover:scale-105 group-hover:bg-navy-700 transition-all duration-300">
                    <Icon size={28} className="text-white" />
                  </div>
                  <h3 className="text-xl font-extrabold text-navy-900 mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {step.title}
                  </h3>
                  <p className="text-navy-500 text-sm leading-relaxed font-light">{step.description}</p>
                </div>

                {/* Arrow between steps (desktop) */}
                {i < steps.length - 1 && (
                  <div className="hidden md:flex absolute -right-3 top-16 z-10 w-6 h-6 bg-white border border-navy-100 rounded-full items-center justify-center shadow-sm">
                    <ArrowRight size={12} className="text-navy-400" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
