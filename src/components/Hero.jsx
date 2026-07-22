import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.55, ease: 'easeOut' },
  }),
};

export default function Hero({ onSearch }) {
  const handleExplore = () => {
    const servicesSection = document.querySelector('#services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[85vh] bg-navy-gradient overflow-hidden flex flex-col justify-between pt-40 sm:pt-48 pb-16"
    >
      {/* Subtle Background Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-navy-600/25 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-20 w-[400px] h-[400px] bg-navy-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 right-1/4 w-[450px] h-[450px] bg-navy-700/30 rounded-full blur-3xl" />
      </div>

      {/* Main Content - positioned slightly lower down */}
      <div className="relative flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full z-10 my-auto mt-6 sm:mt-10">

        {/* Main Headline */}
        <motion.h1
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight"
          style={{ fontFamily: 'Poppins, sans-serif' }}
        >
          Find & Hire Trusted{' '}
          <span className="underline decoration-white/30 underline-offset-8">
            Professionals
          </span>{' '}
          Near You
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-navy-100/90 text-lg sm:text-xl md:text-2xl leading-relaxed mb-10 max-w-3xl font-light"
        >
          Connect directly with ID-verified electricians, plumbers, mechanics, tailors, software developers, and skilled artisans across Katsina State and Northern Nigeria.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <button
            onClick={handleExplore}
            className="w-full sm:w-auto bg-white text-navy-900 hover:bg-navy-50 px-8 py-4 rounded-2xl font-bold text-sm shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            Explore Our Services
            <ArrowRight size={18} />
          </button>

          <button
            onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full sm:w-auto glass border border-white/20 text-white hover:bg-white/10 px-8 py-4 rounded-2xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            Learn About Us
          </button>
        </motion.div>

      </div>

      {/* Wave Transition */}
      <div className="relative w-full mt-12 pointer-events-none">
        <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto block" preserveAspectRatio="none">
          <path d="M0 48H1440V12C1200 36 960 48 720 24C480 0 240 24 0 12V48Z" fill="#050a21" />
        </svg>
      </div>
    </section>
  );
}
