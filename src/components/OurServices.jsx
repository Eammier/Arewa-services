import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap, Droplets, Car, Hammer, Flame, Scissors,
  Camera, Palette, Code2, Wind, User2, Paintbrush, ChevronDown, ChevronUp
} from 'lucide-react';

const categories = [
  {
    id: 'electrician',
    icon: Zap,
    name: 'Electrician',
    desc: 'House wiring, solar installation, inverter repairs, industrial electrical systems.',
  },
  {
    id: 'plumber',
    icon: Droplets,
    name: 'Plumber',
    desc: 'Pipe installation, water heater setup, borehole pumps, leak repairs & drain clearing.',
  },
  {
    id: 'mechanic',
    icon: Car,
    name: 'Mechanic',
    desc: 'Engine overhaul, auto diagnostics, brake repairs, transmission & suspension works.',
  },
  {
    id: 'tailor',
    icon: Scissors,
    name: 'Fashion Tailor',
    desc: 'Kaftan, Babbar Riga, Senator wears, female native dresses & custom embroidery.',
  },
  {
    id: 'carpenter',
    icon: Hammer,
    name: 'Carpenter',
    desc: 'Custom furniture, kitchen cabinets, roofing frameworks, door fitting & restoration.',
  },
  {
    id: 'welder',
    icon: Flame,
    name: 'Metal Welder',
    desc: 'Burglar proofs, entrance gates, steel trusses, tank stands & iron fabrication.',
  },
  {
    id: 'barber',
    icon: User2,
    name: 'Barber & Stylist',
    desc: 'Home service haircut, beard grooming, hair coloring & scalp treatments.',
  },
  {
    id: 'software',
    icon: Code2,
    name: 'Software Developer',
    desc: 'Website development, mobile apps, custom business software & UI design.',
  },
  {
    id: 'cleaner',
    icon: Wind,
    name: 'Cleaning Service',
    desc: 'Post-construction cleaning, residential deep clean, carpet washing & fumigation.',
  },
  {
    id: 'photographer',
    icon: Camera,
    name: 'Photographer',
    desc: 'Wedding photography, event coverage, portraits, videography & drone shots.',
  },
  {
    id: 'designer',
    icon: Palette,
    name: 'Graphic Designer',
    desc: 'Brand identity, logos, promotional banners, flyers & packaging design.',
  },
  {
    id: 'painter',
    icon: Paintbrush,
    name: 'Painter & Decorator',
    desc: 'Interior/exterior wall painting, POP screeding, 3D wall panels & wallpapering.',
  },
];

export default function OurServices() {
  const [showAll, setShowAll] = useState(false);

  // Show only 3 services by default, or all 12 when expanded
  const visibleCategories = showAll ? categories : categories.slice(0, 3);

  return (
    <section id="services" className="section-padding bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block bg-navy-800 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-4 tracking-widest uppercase shadow-md shadow-navy-800/10">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 mb-4 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Comprehensive Professional Services
          </h2>
          <p className="text-navy-700/80 text-base sm:text-lg font-light leading-relaxed">
            Discover our wide range of essential service categories available across Katsina State and Northern Nigeria.
          </p>
        </motion.div>

        {/* Services Grid (3 initial or all 12) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          <AnimatePresence>
            {visibleCategories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  className="group bg-white rounded-3xl p-6 sm:p-8 border border-navy-100 shadow-md hover:shadow-2xl hover:shadow-navy-900/10 hover:border-navy-300 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-14 h-14 rounded-2xl bg-navy-800 text-white flex items-center justify-center shadow-lg shadow-navy-800/20 mb-6 group-hover:scale-105 transition-transform duration-300">
                      <Icon size={26} />
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-navy-900 mb-3 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {cat.name}
                    </h3>
                    <p className="text-navy-600/80 text-xs sm:text-sm leading-relaxed font-light">
                      {cat.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* View All Services Button */}
        <div className="flex justify-center mt-8">
          <button
            onClick={() => setShowAll(!showAll)}
            className="bg-navy-800 text-white hover:bg-navy-700 px-8 py-4 rounded-2xl font-bold text-sm shadow-xl shadow-navy-800/25 transition-all duration-300 flex items-center gap-2.5 cursor-pointer"
          >
            {showAll ? (
              <>
                Show Less Services
                <ChevronUp size={18} />
              </>
            ) : (
              <>
                View All Services
                <ChevronDown size={18} />
              </>
            )}
          </button>
        </div>

      </div>
    </section>
  );
}
