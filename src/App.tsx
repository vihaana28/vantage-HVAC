import { useEffect, useState } from 'react';
import { SmoothScroll } from './components/SmoothScroll';
import { Cursor } from './components/Cursor';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Marquee } from './components/Marquee';
import { Footer } from './components/Footer';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for awwwards feel
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div 
            className="fixed inset-0 z-[99999] bg-[#050505] flex flex-col items-center justify-center text-white"
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.div 
              className="font-display font-black text-6xl md:text-8xl tracking-tighter uppercase overflow-hidden"
            >
              <motion.span
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                className="block"
              >
                Full Proof
              </motion.span>
            </motion.div>
            <div className="absolute bottom-12 right-12 font-sans text-sm tracking-widest text-white/50">
              LOADING SYSTEM...
            </div>
            
            {/* Loading Bar */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10">
              <motion.div 
                className="h-full bg-brand-500"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2.2, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SmoothScroll>
        <Cursor />
        <main className="bg-[#050505] text-[#f5f5f5] min-h-screen selection:bg-brand-500 selection:text-white">
          <Hero />
          <About />
          <Services />
          <Marquee />
          <Footer />
        </main>
      </SmoothScroll>
    </>
  );
}

export default App;
