import React from 'react';
import ParticleBackground from './components/ParticleBackground';
import WheelBoard from './components/WheelBoard';
import CharacterCard from './components/CharacterCard';
import LoadingRunes from './components/LoadingRunes';
import Gallery from './components/Gallery';
import useGameStore from './store/useGameStore';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import AuthOverlay from './components/AuthOverlay';
import useAuthStore from './store/useAuthStore';
import { useEffect, useState } from 'react';

function App() {
  const { generatedCharacter, isGenerating, gallery, clearGallery, syncWithBackend } = useGameStore();
  const { token, user } = useAuthStore();
  const [viewMode, setViewMode] = useState(user ? 'game' : 'landing');

  useEffect(() => {
    if (token) {
      syncWithBackend();
      setViewMode('game');
    }
  }, [token, syncWithBackend]);

  const handleNuclearReset = () => {
    if (window.confirm("Nuclear Reset? This will clear all data and fix image errors.")) {
      clearGallery();
      localStorage.clear();
      window.location.reload();
    }
  };

  const scrollToGallery = () => {
    document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen text-white relative">
      <ParticleBackground />

      <AnimatePresence mode="wait">
        {viewMode === 'landing' ? (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-full"
          >
            <LandingPage onStart={() => setViewMode('auth')} />
          </motion.div>
        ) : viewMode === 'auth' ? (
          <motion.div
            key="auth"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-full"
          >
            <AuthOverlay onAuthSuccess={() => setViewMode('game')} />
          </motion.div>
        ) : (
          <>
            <Navbar />
            <motion.div
              key="game"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full h-full"
            >
              {/* Main Container */}
              <main className="relative z-10 flex flex-col items-center max-w-[100vw] overflow-x-hidden pt-4 md:pt-8 min-h-screen">

                {/* Nuclear Reset Button */}
                <div className="absolute top-6 right-6">
                  <button
                    onClick={handleNuclearReset}
                    className="text-[10px] font-mono text-gray-700 hover:text-red-500 transition-colors uppercase tracking-[0.2em] border border-gray-900 px-3 py-1 rounded hover:border-red-900"
                  >
                    Nuclear Reset
                  </button>
                </div>

                {/* Title Section */}
                <div className="text-center px-4 mb-4 md:mb-8 max-w-4xl mx-auto mt-16 md:mt-20">
                  <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="font-cinzel-dec text-4xl md:text-6xl lg:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-600 mb-2 drop-shadow-[0_0_15px_rgba(255,215,0,0.5)] tracking-tight"
                  >
                    WHEEL OF DESTINY
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="font-cinzel text-xl md:text-2xl text-purple-300 italic tracking-widest text-glow-purple"
                  >
                    Spin the wheels. Forge your fate.
                  </motion.p>
                </div>

                {/* Hero / Spin Area */}
                <section id="spin" className="w-full flex-shrink-0 flex flex-col items-center justify-center min-h-[50vh]">
                  <WheelBoard />
                </section>

                {/* Card Reveal Area */}
                <AnimatePresence mode="wait">
                  {isGenerating ? (
                    <motion.section
                      key="loading"
                      id="loading"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="w-full"
                    >
                      <LoadingRunes />
                    </motion.section>
                  ) : generatedCharacter ? (
                    <motion.section
                      key="card"
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="w-full"
                    >
                      <CharacterCard />
                    </motion.section>
                  ) : null}
                </AnimatePresence>

                {/* Scroll Divider to Gallery */}
                {gallery.length > 0 && !isGenerating && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="flex flex-col items-center mt-20 mb-10 cursor-pointer group"
                    onClick={scrollToGallery}
                  >
                    <span className="font-cinzel text-gray-500 group-hover:text-gold transition-colors mb-2 uppercase tracking-widest text-sm">
                      View Gallery
                    </span>
                    <ChevronDown className="text-gray-500 group-hover:text-gold animate-bounce transition-colors" />
                  </motion.div>
                )}

                {/* Gallery Area */}
                <Gallery />

                {/* Version Tag */}
                <div className="fixed bottom-4 right-4 text-[10px] font-mono text-gray-700 pointer-events-none select-none">
                  v2.0.2 Stable
                </div>
              </main>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
