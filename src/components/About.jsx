import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Star, MapPin, PhoneCall, CheckCircle2, UserPlus, ArrowRight, X } from 'lucide-react';

const pillars = [
  {
    icon: ShieldCheck,
    title: '100% Verified Artisans',
    desc: 'Every provider undergoes identity checks, skill verification, and background review before joining our platform.',
  },
  {
    icon: PhoneCall,
    title: 'Direct Connection',
    desc: 'No middleman, no hidden agency fees. Contact our team or providers directly via 08133870032 for instant service.',
  },
  {
    icon: Star,
    title: 'Genuine Community Reviews',
    desc: 'Read authentic ratings from real clients in your city to make confident hiring decisions every single time.',
  },
  {
    icon: MapPin,
    title: 'Katsina State & Beyond',
    desc: 'Active across Katsina Metropolis, Daura, Funtua, Kankia, Dutsin-Ma, Malumfashi, and surrounding areas.',
  },
];

const steps = [
  {
    num: '01',
    title: 'Search & Select Service',
    desc: 'Explore our comprehensive list of service categories required for your home, car, or business.',
  },
  {
    num: '02',
    title: 'Connect Directly',
    desc: 'Call or WhatsApp 08133870032 directly to discuss your specific requirements and schedule service.',
  },
  {
    num: '03',
    title: 'Get Job Done & Rate',
    desc: 'Enjoy reliable service delivery and leave feedback to help our local community thrive.',
  },
];

export default function About() {
  const [providerModal, setProviderModal] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleProviderSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setProviderModal(false);
    }, 2500);
  };

  return (
    <section id="about" className="section-padding bg-navy-gradient relative text-white overflow-hidden">
      {/* Background Ambient Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-navy-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-navy-500/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block glass px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-white border border-white/20 mb-4 shadow-md">
            About Arewa Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Empowering Katsina State & Northern Nigeria
          </h2>
          <p className="text-navy-100/90 text-base sm:text-lg font-light leading-relaxed">
            Arewa Services is the premier digital service platform based in Katsina State, built to connect clients with verified artisans, skilled tradespeople, and dependable professionals.
          </p>
        </motion.div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {pillars.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="glass rounded-3xl p-6 border border-white/15 hover:bg-white/10 hover:border-white/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white text-navy-900 flex items-center justify-center mb-5 shadow-lg font-bold">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {item.title}
                  </h3>
                  <p className="text-white/80 text-xs font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* How It Works Section */}
        <div className="glass rounded-3xl p-8 sm:p-12 border border-white/20 shadow-2xl mb-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
              How It Works in 3 Simple Steps
            </h3>
            <p className="text-white/80 text-sm font-light">
              Getting quality service completed in Katsina State has never been this effortless.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {steps.map((step) => (
              <div key={step.num} className="flex flex-col items-center text-center relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-white text-navy-950 flex items-center justify-center font-extrabold text-xl shadow-xl mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  {step.num}
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{step.title}</h4>
                <p className="text-white/75 text-xs leading-relaxed font-light">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Become a Provider CTA Banner */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 text-navy-900 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-navy-50 text-navy-800 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 border border-navy-100">
              <UserPlus size={14} />
              For Service Providers
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-900 mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Are You a Skilled Professional in Katsina State?
            </h3>
            <p className="text-navy-700/80 text-sm font-light leading-relaxed">
              Join verified electricians, plumbers, tailors, developers, and mechanics expanding their reach across Katsina State and Northern Nigeria. Free registration!
            </p>
          </div>

          <button
            onClick={() => setProviderModal(true)}
            className="bg-navy-800 text-white hover:bg-navy-700 px-8 py-4 rounded-2xl font-bold text-sm shadow-xl shadow-navy-800/30 transition-all duration-300 flex items-center gap-3 whitespace-nowrap"
          >
            Become a Provider
            <ArrowRight size={18} />
          </button>
        </div>

      </div>

      {/* Provider Registration Modal */}
      <AnimatePresence>
        {providerModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white text-navy-900 w-full max-w-lg rounded-3xl p-6 sm:p-8 shadow-2xl border border-navy-100 relative"
            >
              <button
                onClick={() => setProviderModal(false)}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-navy-50 text-navy-600 transition-colors"
              >
                <X size={20} />
              </button>

              <h3 className="text-2xl font-extrabold text-navy-900 mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Join as a Service Provider
              </h3>
              <p className="text-navy-600 text-xs mb-6 font-light">
                Fill in your details below to register your profile for free on Arewa Services.
              </p>

              {formSubmitted ? (
                <div className="text-center py-8">
                  <CheckCircle2 size={48} className="text-navy-800 mx-auto mb-3" />
                  <h4 className="font-bold text-navy-900 text-lg mb-1">Registration Submitted!</h4>
                  <p className="text-navy-600 text-xs">Our team will verify your details and activate your profile within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleProviderSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-navy-800 mb-1">Full Name</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Ibrahim Abubakar"
                      className="w-full bg-navy-50 border border-navy-100 rounded-xl px-4 py-2.5 text-xs text-navy-900 focus:outline-none focus:border-navy-800"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-navy-800 mb-1">Service Profession</label>
                      <select required className="w-full bg-navy-50 border border-navy-100 rounded-xl px-3 py-2.5 text-xs text-navy-900 focus:outline-none focus:border-navy-800">
                        <option value="">Select Profession</option>
                        <option value="Electrician">Electrician</option>
                        <option value="Plumber">Plumber</option>
                        <option value="Mechanic">Mechanic</option>
                        <option value="Tailor">Fashion Tailor</option>
                        <option value="Developer">Software Developer</option>
                        <option value="Carpenter">Carpenter</option>
                        <option value="Cleaner">Cleaner</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-navy-800 mb-1">Location</label>
                      <select required className="w-full bg-navy-50 border border-navy-100 rounded-xl px-3 py-2.5 text-xs text-navy-900 focus:outline-none focus:border-navy-800">
                        <option value="Katsina">Katsina Metropolis</option>
                        <option value="Daura">Daura</option>
                        <option value="Funtua">Funtua</option>
                        <option value="Kankia">Kankia</option>
                        <option value="Other">Other Northern Location</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-navy-800 mb-1">Phone Number (WhatsApp)</label>
                    <input
                      required
                      type="tel"
                      defaultValue="08133870032"
                      placeholder="08133870032"
                      className="w-full bg-navy-50 border border-navy-100 rounded-xl px-4 py-2.5 text-xs text-navy-900 focus:outline-none focus:border-navy-800"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-navy-800 text-white font-bold text-xs py-3 rounded-xl hover:bg-navy-700 transition-colors shadow-lg shadow-navy-800/20"
                  >
                    Submit Application
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
