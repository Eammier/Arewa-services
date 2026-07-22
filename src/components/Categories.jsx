import { motion } from 'framer-motion';
import {
  Zap, Droplets, Car, Hammer, Flame, Scissors,
  Smartphone, Camera, Palette, Code2, Wind, User2,
  ChevronRight
} from 'lucide-react';

const categories = [
  { icon: Zap,       name: 'Electrician',        count: '1,240+' },
  { icon: Droplets,  name: 'Plumber',             count: '980+' },
  { icon: Car,       name: 'Mechanic',            count: '1,100+' },
  { icon: Hammer,    name: 'Carpenter',           count: '740+' },
  { icon: Flame,     name: 'Welder',              count: '520+' },
  { icon: Scissors,  name: 'Tailor',              count: '1,350+' },
  { icon: User2,     name: 'Barber',              count: '890+' },
  { icon: Smartphone,name: 'Hair Stylist',        count: '670+' },
  { icon: Camera,    name: 'Photographer',        count: '430+' },
  { icon: Palette,   name: 'Graphic Designer',    count: '380+' },
  { icon: Code2,     name: 'Software Developer',  count: '290+' },
  { icon: Wind,      name: 'Cleaner',             count: '1,020+' },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

export default function Categories() {
  return (
    <section id="categories" className="section-padding bg-navy-soft">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="flex flex-col items-center text-center mb-14"
        >
          <span className="inline-block bg-navy-800/8 text-navy-700 text-xs font-bold px-4 py-1.5 rounded-full mb-4 tracking-widest uppercase border border-navy-200/60">
            Browse Categories
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 mb-4 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
            All Service Categories
          </h2>
          <p className="text-navy-500 text-base sm:text-lg max-w-lg mx-auto text-center font-light leading-relaxed">
            Explore our wide range of professional services available across Northern Nigeria
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4"
        >
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.name}
                variants={cardVariant}
                whileHover={{ y: -5, scale: 1.03 }}
                className="group bg-white rounded-2xl p-4 sm:p-5 text-center cursor-pointer shadow-sm hover:shadow-xl hover:shadow-navy-800/10 border border-navy-100/70 hover:border-navy-300/60 transition-all duration-300"
              >
                <div className="w-11 h-11 sm:w-13 sm:h-13 mx-auto mb-3 rounded-xl bg-navy-800 flex items-center justify-center shadow-md shadow-navy-800/20 group-hover:scale-110 group-hover:bg-navy-700 transition-all duration-300">
                  <Icon size={20} className="text-white" />
                </div>
                <h3 className="text-navy-800 font-bold text-xs sm:text-sm mb-1 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  {cat.name}
                </h3>
                <p className="text-navy-400 text-[10px] sm:text-xs font-medium">{cat.count} Providers</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex justify-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 bg-navy-800 text-white px-8 py-3.5 rounded-2xl font-semibold text-sm shadow-lg shadow-navy-800/25 hover:bg-navy-700 transition-all"
          >
            View All Categories
            <ChevronRight size={16} />
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
}
