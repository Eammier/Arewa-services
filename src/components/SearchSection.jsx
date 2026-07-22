import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, ChevronDown, Zap } from 'lucide-react';

const categories = [
  'Electrician', 'Plumber', 'Mechanic', 'Carpenter', 'Welder', 'Tailor',
  'Barber', 'Hair Stylist', 'Photographer', 'Graphic Designer', 'Software Developer', 'Cleaner',
];

const locations = [
  'Kano', 'Kaduna', 'Abuja', 'Sokoto', 'Maiduguri', 'Zaria', 'Jos', 'Bauchi', 'Katsina', 'Kebbi',
];

const popularSearches = ['Electrician', 'Plumber', 'Tailor', 'Mechanic', 'POS Agent', 'Software Developer'];

export default function SearchSection() {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);

  const handlePopular = (term) => {
    setSelectedCategory(term);
  };

  return (
    <section id="search" className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-800 mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Find the Right Professional
          </h2>
          <p className="text-navy-500 text-base">Search from thousands of verified professionals in your area</p>
        </motion.div>

        {/* Search Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-white rounded-3xl shadow-2xl shadow-navy-800/10 border border-navy-100 p-4 sm:p-6"
        >
          <div className="flex flex-col md:flex-row gap-3">
            {/* Category Dropdown */}
            <div className="relative flex-1">
              <div
                onClick={() => { setCategoryOpen(!categoryOpen); setLocationOpen(false); }}
                className="flex items-center gap-3 px-4 py-4 bg-navy-50 border border-navy-100 rounded-2xl cursor-pointer hover:border-navy-300 transition-all group"
              >
                <div className="w-9 h-9 bg-navy-800 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Search size={16} className="text-white" />
                </div>
                <div className="flex-1 text-left">
                  <div className="text-xs text-navy-400 mb-0.5">Service Category</div>
                  <div className={`text-sm font-medium ${selectedCategory ? 'text-navy-800' : 'text-navy-400'}`}>
                    {selectedCategory || 'What service do you need?'}
                  </div>
                </div>
                <ChevronDown size={16} className={`text-navy-400 transition-transform ${categoryOpen ? 'rotate-180' : ''}`} />
              </div>
              {categoryOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-navy-100 rounded-2xl shadow-xl z-20 max-h-56 overflow-y-auto">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => { setSelectedCategory(cat); setCategoryOpen(false); }}
                      className={`w-full text-left px-4 py-3 text-sm hover:bg-navy-50 transition-colors first:rounded-t-2xl last:rounded-b-2xl ${selectedCategory === cat ? 'text-navy-800 font-semibold bg-navy-50' : 'text-navy-600'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Location Dropdown */}
            <div className="relative flex-1">
              <div
                onClick={() => { setLocationOpen(!locationOpen); setCategoryOpen(false); }}
                className="flex items-center gap-3 px-4 py-4 bg-navy-50 border border-navy-100 rounded-2xl cursor-pointer hover:border-navy-300 transition-all"
              >
                <div className="w-9 h-9 bg-navy-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin size={16} className="text-white" />
                </div>
                <div className="flex-1 text-left">
                  <div className="text-xs text-navy-400 mb-0.5">Location</div>
                  <div className={`text-sm font-medium ${selectedLocation ? 'text-navy-800' : 'text-navy-400'}`}>
                    {selectedLocation || 'Select your city'}
                  </div>
                </div>
                <ChevronDown size={16} className={`text-navy-400 transition-transform ${locationOpen ? 'rotate-180' : ''}`} />
              </div>
              {locationOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-navy-100 rounded-2xl shadow-xl z-20 max-h-56 overflow-y-auto">
                  {locations.map((loc) => (
                    <button
                      key={loc}
                      onClick={() => { setSelectedLocation(loc); setLocationOpen(false); }}
                      className={`w-full text-left px-4 py-3 text-sm hover:bg-navy-50 transition-colors first:rounded-t-2xl last:rounded-b-2xl ${selectedLocation === loc ? 'text-navy-800 font-semibold bg-navy-50' : 'text-navy-600'}`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Search Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2 bg-navy-800 text-white px-8 py-4 rounded-2xl font-semibold text-sm shadow-lg shadow-navy-800/30 hover:bg-navy-700 transition-all whitespace-nowrap"
            >
              <Search size={18} />
              Search Now
            </motion.button>
          </div>
        </motion.div>

        {/* Popular Searches */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center gap-2.5 mt-6 justify-center"
        >
          <div className="flex items-center gap-1.5 text-navy-400 text-sm">
            <Zap size={13} />
            <span>Popular:</span>
          </div>
          {popularSearches.map((term) => (
            <button
              key={term}
              onClick={() => handlePopular(term)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${
                selectedCategory === term
                  ? 'bg-navy-800 text-white border-navy-800'
                  : 'bg-white text-navy-600 border-navy-200 hover:border-navy-400 hover:text-navy-800'
              }`}
            >
              {term}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
