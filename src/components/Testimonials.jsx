import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Amina Lawal',
    location: 'Kano, Nigeria',
    profession: 'Business Owner',
    rating: 5,
    text: 'Arewa Services completely changed how I find professionals. I needed an electrician urgently and found a verified one within 10 minutes. The quality of service was outstanding!',
    initials: 'AL',
    color: 'from-navy-800 to-navy-600',
  },
  {
    name: 'Chukwuemeka Obi',
    location: 'Abuja, Nigeria',
    profession: 'Property Manager',
    rating: 5,
    text: 'As someone who manages multiple properties, I rely on Arewa Services constantly. The verified reviews give me confidence, and the professionals are always punctual and skilled.',
    initials: 'CO',
    color: 'from-navy-700 to-navy-500',
  },
  {
    name: 'Maryam Abdullahi',
    location: 'Kaduna, Nigeria',
    profession: 'Fashion Entrepreneur',
    rating: 5,
    text: 'I found my amazing fashion photographer through Arewa Services. The quality of work matched perfectly with the stellar reviews. I will always come back here first!',
    initials: 'MA',
    color: 'from-navy-900 to-navy-700',
  },
  {
    name: 'Suleiman Garba',
    location: 'Sokoto, Nigeria',
    profession: 'Restaurant Owner',
    rating: 4,
    text: 'The platform is clean, easy to use, and fast. Found a great carpenter for my restaurant renovation. The WhatsApp contact feature was especially convenient for quick communication.',
    initials: 'SG',
    color: 'from-navy-800 to-navy-600',
  },
  {
    name: 'Halima Nuhu',
    location: 'Maiduguri, Nigeria',
    profession: 'Event Organizer',
    rating: 5,
    text: 'Arewa Services has become my go-to platform for every event. From photographers to caterers, I can trust that every professional listed here is reliable and verified.',
    initials: 'HN',
    color: 'from-navy-700 to-navy-500',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const t = testimonials[current];

  return (
    <section id="testimonials" className="section-padding bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-14 w-full"
        >
          <span className="inline-block bg-navy-800/10 text-navy-800 text-xs font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wider uppercase">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            What Our Customers Say
          </h2>
          <p className="text-navy-500 text-base max-w-md mx-auto text-center">
            Real stories from real customers across Northern Nigeria
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="bg-white border border-navy-100/60 rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-10 md:p-14 shadow-2xl shadow-navy-800/5 relative"
            >
              {/* Quote icon */}
              <div className="absolute top-10 right-10 text-navy-100/60">
                <Quote size={52} fill="currentColor" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={18}
                    className={s <= t.rating ? 'text-navy-800 fill-navy-800' : 'text-navy-200'}
                  />
                ))}
              </div>

              {/* Review text */}
              <p className="text-navy-800 text-lg sm:text-xl leading-relaxed mb-8 relative z-10 font-light">
                "{t.text}"
              </p>

              {/* Customer info */}
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${t.color} flex items-center justify-center flex-shrink-0 shadow-md shadow-navy-800/10`}>
                  <span className="text-white font-bold text-lg" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {t.initials}
                  </span>
                </div>
                <div>
                  <div className="text-navy-900 font-bold text-base" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {t.name}
                  </div>
                  <div className="text-navy-400 text-xs font-medium">{t.profession} · {t.location}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full border-2 border-navy-200 flex items-center justify-center text-navy-500 hover:bg-navy-800 hover:text-white hover:border-navy-800 transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all duration-300 ${i === current ? 'w-8 h-3 bg-navy-800' : 'w-3 h-3 bg-navy-200 hover:bg-navy-400'}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-11 h-11 rounded-full border-2 border-navy-200 flex items-center justify-center text-navy-500 hover:bg-navy-800 hover:text-white hover:border-navy-800 transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Other testimonial thumbs */}
        <div className="flex justify-center gap-3 mt-8 flex-wrap">
          {testimonials.map((t, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`transition-all duration-300 ${i === current ? 'ring-2 ring-navy-800 ring-offset-2' : 'opacity-50 hover:opacity-80'}`}
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center`}>
                <span className="text-white font-bold text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  {t.initials}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
