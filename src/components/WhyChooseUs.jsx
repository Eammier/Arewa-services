import { motion } from 'framer-motion';
import { ShieldCheck, Star, Zap, MapPin, Lock, BadgeDollarSign } from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    title: 'Verified Professionals',
    description: 'Every provider is manually vetted, ID-verified, and background-checked before joining our platform.',
  },
  {
    icon: Star,
    title: 'Trusted Reviews',
    description: 'Real ratings from real customers. Make informed decisions backed by genuine community feedback.',
  },
  {
    icon: Zap,
    title: 'Fast Search',
    description: 'Find the right professional in seconds with our intelligent search and smart filtering system.',
  },
  {
    icon: MapPin,
    title: 'Local Experts',
    description: 'Professionals who understand your local environment, language, and needs across 20+ cities.',
  },
  {
    icon: Lock,
    title: 'Secure Platform',
    description: 'Your data and interactions are protected with enterprise-grade security standards and privacy.',
  },
  {
    icon: BadgeDollarSign,
    title: 'Affordable Services',
    description: 'Compare prices and choose services that fit your budget with transparent, competitive pricing.',
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function WhyChooseUs() {
  return (
    <section id="about" className="section-padding bg-navy-gradient relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-80 h-80 bg-navy-500/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-navy-600/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-navy-700/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="flex flex-col items-center text-center mb-14"
        >
          <span className="inline-block bg-white/10 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-4 tracking-widest uppercase border border-white/20">
            Why Arewa Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Why Choose Arewa Services?
          </h2>
          <p className="text-navy-200 text-base sm:text-lg max-w-lg mx-auto text-center font-light leading-relaxed">
            We connect you with the best professionals while ensuring a safe, fast, and reliable experience.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={cardVariant}
                whileHover={{ y: -5 }}
                className="glass border border-white/10 rounded-2xl p-6 sm:p-7 group hover:bg-white/5 hover:border-white/20 transition-all duration-300 shadow-lg shadow-navy-950/20 flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-white/20 transition-all duration-300">
                  <Icon size={22} className="text-white" />
                </div>
                <h3 className="text-white font-bold text-base mb-2.5" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  {feature.title}
                </h3>
                <p className="text-navy-200/80 text-sm leading-relaxed font-light">{feature.description}</p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
