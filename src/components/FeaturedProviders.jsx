import { motion } from 'framer-motion';
import { Star, MapPin, CheckCircle2, Phone, MessageCircle, Circle } from 'lucide-react';

const providers = [
  {
    name: 'Musa Ibrahim',
    profession: 'Master Electrician',
    location: 'Kano, Nassarawa',
    rating: 4.9,
    reviews: 124,
    available: true,
    initials: 'MI',
    color: 'from-navy-800 to-navy-600',
    phone: '+2348012345678',
  },
  {
    name: 'Fatima Yusuf',
    profession: 'Fashion Designer & Tailor',
    location: 'Kaduna, Barnawa',
    rating: 4.8,
    reviews: 98,
    available: true,
    initials: 'FY',
    color: 'from-navy-700 to-navy-500',
    phone: '+2348087654321',
  },
  {
    name: 'Aliyu Bello',
    profession: 'Software Developer',
    location: 'Abuja, Wuse II',
    rating: 5.0,
    reviews: 57,
    available: false,
    initials: 'AB',
    color: 'from-navy-900 to-navy-700',
    phone: '+2348023456789',
  },
  {
    name: 'Hauwa Lawal',
    profession: 'Professional Photographer',
    location: 'Kano, Tarauni',
    rating: 4.7,
    reviews: 83,
    available: true,
    initials: 'HL',
    color: 'from-navy-800 to-navy-600',
    phone: '+2348098765432',
  },
  {
    name: 'Ibrahim Sule',
    profession: 'Auto Mechanic',
    location: 'Sokoto, Gawon Nama',
    rating: 4.9,
    reviews: 211,
    available: true,
    initials: 'IS',
    color: 'from-navy-700 to-navy-500',
    phone: '+2348076543210',
  },
  {
    name: 'Zainab Umar',
    profession: 'Interior Designer',
    location: 'Kaduna, Malali',
    rating: 4.6,
    reviews: 41,
    available: true,
    initials: 'ZU',
    color: 'from-navy-900 to-navy-700',
    phone: '+2348065432109',
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={12}
          className={star <= Math.round(rating) ? 'text-navy-800 fill-navy-800' : 'text-navy-200'}
        />
      ))}
    </div>
  );
}

export default function FeaturedProviders() {
  return (
    <section id="providers" className="section-padding bg-navy-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-navy-800/10 text-navy-800 text-xs font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wider uppercase">
            Top Rated
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Featured Professionals
          </h2>
          <p className="text-navy-500 text-base max-w-lg mx-auto">
            Handpicked top-rated professionals trusted by hundreds of customers
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {providers.map((provider, i) => (
            <motion.div
              key={provider.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl hover:shadow-navy-800/10 border border-navy-100 hover:border-navy-200 transition-all duration-300 group"
            >
              {/* Header row */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  {/* Avatar */}
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${provider.color} flex items-center justify-center shadow-md flex-shrink-0`}>
                    <span className="text-white font-bold text-lg" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {provider.initials}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-navy-900 font-bold text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {provider.name}
                    </h3>
                    <p className="text-navy-500 text-xs">{provider.profession}</p>
                  </div>
                </div>
                {/* Verified badge */}
                <div className="flex items-center gap-1 bg-navy-50 px-2 py-1 rounded-lg">
                  <CheckCircle2 size={11} className="text-navy-600" />
                  <span className="text-navy-600 text-[10px] font-semibold">Verified</span>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-1.5 mb-3">
                <MapPin size={13} className="text-navy-400 flex-shrink-0" />
                <span className="text-navy-500 text-xs">{provider.location}</span>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <StarRating rating={provider.rating} />
                <span className="text-navy-800 font-bold text-sm">{provider.rating}</span>
                <span className="text-navy-400 text-xs">({provider.reviews} reviews)</span>
              </div>

              {/* Availability */}
              <div className="flex items-center gap-1.5 mb-5">
                <div className={`w-2 h-2 rounded-full ${provider.available ? 'bg-navy-800 animate-pulse' : 'bg-navy-300'}`} />
                <span className={`text-xs font-semibold ${provider.available ? 'text-navy-800' : 'text-navy-400'}`}>
                  {provider.available ? 'Available Now' : 'Currently Busy'}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <motion.a
                  href={`tel:${provider.phone}`}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex-1 flex items-center justify-center gap-1.5 bg-navy-800 text-white py-2.5 rounded-xl text-xs font-semibold hover:bg-navy-700 transition-colors"
                >
                  <Phone size={13} />
                  Call
                </motion.a>
                <motion.a
                  href={`https://wa.me/${provider.phone.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex-1 flex items-center justify-center gap-1.5 btn-whatsapp py-2.5 rounded-xl text-xs font-semibold transition-colors"
                >
                  <MessageCircle size={13} />
                  WhatsApp
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-10"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 border-2 border-navy-800 text-navy-800 px-8 py-3.5 rounded-2xl font-semibold text-sm hover:bg-navy-800 hover:text-white transition-all duration-300"
          >
            View All Professionals
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
