import { motion } from 'framer-motion';
import { Star, Users, Grid3X3, MapPin } from 'lucide-react';

const stats = [
  { icon: <Star className="text-white fill-white" size={22} />, value: '4.9 / 5', label: 'Average Rating' },
  { icon: <Users size={22} className="text-white" />, value: '10,000+', label: 'Verified Professionals' },
  { icon: <Grid3X3 size={22} className="text-white" />, value: '50+', label: 'Service Categories' },
  { icon: <MapPin size={22} className="text-white" />, value: 'Katsina', label: 'State & Beyond' },
];

export default function Stats() {
  return (
    <section className="bg-navy-950 py-10 border-y border-white/10 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-navy-900/80 border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col items-center justify-center text-center hover:bg-navy-800/80 transition-all duration-300 shadow-xl"
            >
              <div className="mb-3 p-3 rounded-2xl bg-white/10 flex items-center justify-center">
                {stat.icon}
              </div>
              <div
                className="text-white font-extrabold text-2xl sm:text-3xl leading-none mb-1.5"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                {stat.value}
              </div>
              <div className="text-white/80 text-xs sm:text-sm font-semibold tracking-wide">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
