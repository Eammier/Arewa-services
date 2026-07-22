import { motion } from 'framer-motion';
import { Users, TrendingUp, BadgeCheck, Star, Globe, ArrowRight } from 'lucide-react';

const benefits = [
  { icon: Users, text: 'Reach more customers across Northern Nigeria' },
  { icon: TrendingUp, text: 'Increase your monthly income significantly' },
  { icon: BadgeCheck, text: 'Get a verified professional profile badge' },
  { icon: Star, text: 'Build trust with real customer reviews' },
  { icon: Globe, text: 'Expand your business reach to new cities' },
];

export default function BecomeProvider() {
  return (
    <section id="become-provider" className="section-padding bg-navy-soft">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-navy-gradient rounded-[2.5rem] overflow-hidden relative">
          {/* Background decorations */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-navy-500/30 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-navy-600/30 rounded-full blur-3xl" />
            <div className="absolute top-1/2 right-1/4 w-40 h-40 bg-white/5 rounded-full" />
            <div className="absolute top-8 left-1/3 w-24 h-24 bg-white/5 rounded-full" />
          </div>

          <div className="relative flex flex-col items-center text-center px-6 sm:px-12 lg:px-16 py-16 max-w-4xl mx-auto w-full">
            {/* Intro Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex flex-col items-center w-full"
            >
              <span className="inline-block bg-white/10 text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-5 tracking-wider uppercase border border-white/20">
                Join Our Network
              </span>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight max-w-2xl"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Grow Your Business with{' '}
                <span className="text-navy-200">Arewa Services</span>
              </h2>
              <p className="text-navy-200 text-base leading-relaxed mb-8 max-w-xl mx-auto font-light">
                Join thousands of professionals who are growing their income and customer base by listing their services on Arewa Services. Registration is completely free.
              </p>

              <motion.button
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-3 bg-white text-navy-800 px-8 py-4.5 rounded-2xl font-bold text-base shadow-xl shadow-navy-950/30 hover:bg-navy-50 hover:shadow-2xl hover:shadow-white/5 transition-all duration-300"
              >
                Register Now — It's Free
                <ArrowRight size={18} />
              </motion.button>

              <p className="text-navy-300 text-xs mt-4">No hidden fees · No credit card required · Start in minutes</p>
            </motion.div>

            {/* Benefits list (centered grid) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="grid sm:grid-cols-2 gap-4 w-full mt-14"
            >
              {benefits.map((benefit, i) => {
                const Icon = benefit.icon;
                return (
                  <motion.div
                    key={benefit.text}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 * i + 0.3 }}
                    className="glass border border-white/10 rounded-2xl px-6 py-4.5 flex items-center justify-start gap-4 hover:bg-white/5 hover:border-white/20 transition-all duration-300 shadow-md shadow-navy-950/10 text-left"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-white" />
                    </div>
                    <span className="text-white text-sm font-semibold flex-1">{benefit.text}</span>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
