import './index.css';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import OurServices from './components/OurServices';
import About from './components/About';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import BackToTop from './components/BackToTop';

function App() {
  const handleHeroSearch = () => {
    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen overflow-x-hidden w-full flex flex-col bg-white font-sans text-navy-900 antialiased selection:bg-navy-800 selection:text-white">
        {/* 1. Navbar */}
        <Navbar />

        <main className="flex-1 w-full">
          {/* 2. Hero */}
          <Hero onSearch={handleHeroSearch} />

          {/* Stats Bar between Hero and Our Services */}
          <Stats />

          {/* 3. Our Services */}
          <OurServices />

          {/* 4. About */}
          <About />

          {/* 5. Frequently Asked Questions */}
          <FAQ />
        </main>

        {/* 6. Footer */}
        <Footer />

        {/* Global Floating Action Overlay Utilities */}
        <WhatsAppButton />
        <BackToTop />
      </div>
    </ThemeProvider>
  );
}

export default App;
