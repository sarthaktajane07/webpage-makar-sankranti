import React, { useState, useEffect } from 'react';
import HeroMakarSankranti from './components/HeroMakarSankranti';
import TilgulSection from './components/TilgulSection';
import MaharashtraTraditions from './components/MaharashtraTraditions';
import GreetingQuote from './components/GreetingQuote';
import Footer from './components/Footer';
import Preloader from './components/Preloader';
import { motion, AnimatePresence } from 'framer-motion';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import LanguageToggle from './components/LanguageToggle';

const AppContent = () => {
  const { t } = useLanguage();

  const parseBoldText = (text) => {
    const parts = text.split(/(\*\*.*?\*\*)/);
    return parts.map((part, index) =>
      part.startsWith('**') && part.endsWith('**') ? (
        <strong key={index} className="text-yellow-400">{part.slice(2, -2)}</strong>
      ) : (
        part
      )
    );
  };

  return (
    <motion.div
      className="min-h-screen bg-midnight text-white overflow-x-hidden font-display selection:bg-orange-500 selection:text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <LanguageToggle />
      <HeroMakarSankranti />

      {/* About Section */}
      <section className="py-20 px-4 md:px-20 bg-gradient-to-b from-deepblue to-midnight relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.h2
            className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-yellow-400 mb-8 font-marathi drop-shadow-md py-2 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, type: "spring" }}
          >
            {t.about.title}
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-gray-300 leading-relaxed font-marathi"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            {parseBoldText(t.about.description)}
          </motion.p>

          <motion.div
            className="flex justify-center flex-wrap gap-4 mt-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: { transition: { staggerChildren: 0.1 } }
            }}
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                className={`px-6 py-2 rounded-full text-sm font-bold font-marathi shadow-[0_0_15px_rgba(255,153,0,0.2)] border
                        ${i === 0 ? 'bg-orange-900/40 border-orange-500/30 text-orange-300' : ''}
                        ${i === 1 ? 'bg-pink-900/40 border-pink-500/30 text-pink-300' : ''}
                        ${i === 2 ? 'bg-yellow-900/40 border-yellow-500/30 text-yellow-300' : ''}
                    `}
              >
                {t.about.tags[i]}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            className="mt-12 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(255,153,51,0.2)] border border-orange-500/30 mx-auto max-w-3xl"
            initial={{ opacity: 0, y: 50, rotateX: 10 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <video
              className="w-full h-auto"
              controls
              loop
              playsInline
            >
              <source src="/assets/makr_sankranti.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </motion.div>
        </div>
      </section>

      <TilgulSection />

      <MaharashtraTraditions />

      <GreetingQuote />

      <Footer />

    </motion.div>
  );
};

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for assets
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <LanguageProvider>
      <AnimatePresence mode="wait">
        {loading ? <Preloader key="preloader" /> : <AppContent key="app" />}
      </AnimatePresence>
    </LanguageProvider>
  );
}

export default App;
