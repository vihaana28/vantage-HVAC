import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden flex flex-col justify-end pb-12 px-6 md:px-12">
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y, opacity }}
      >
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2500&auto=format&fit=crop" 
          alt="Modern Minimalist Interior"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Nav Overlay */}
      <nav className="absolute top-0 left-0 w-full p-6 md:p-12 z-20 flex justify-between items-center mix-blend-difference text-white">
        <div className="font-display font-bold text-xl tracking-tighter">FP.HVAC</div>
        <div className="hidden md:flex gap-8 font-sans text-sm tracking-widest uppercase">
          <a href="#about" className="hover:text-brand-400 transition-colors">About</a>
          <a href="#services" className="hover:text-brand-400 transition-colors">Services</a>
          <a href="#contact" className="hover:text-brand-400 transition-colors">Contact</a>
        </div>
        <button className="font-sans text-sm border border-white/30 rounded-full px-6 py-2 hover:bg-white hover:text-black transition-colors">
          GET A QUOTE
        </button>
      </nav>

      {/* Hero Content */}
      <div className="relative z-20 w-full flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="flex flex-col">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <h1 className="font-display text-[12vw] md:text-[8vw] leading-[0.85] font-extrabold tracking-tighter uppercase text-white">
              Full Proof
            </h1>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="font-display text-[12vw] md:text-[8vw] leading-[0.85] font-extrabold tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-red-500">
              Climate.
            </h1>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col items-start md:items-end gap-4 max-w-xs"
        >
          <p className="text-white/80 font-sans text-sm md:text-base text-left md:text-right">
            Engineering absolute comfort. We master the elements so you don't have to. Premium HVAC solutions for modern spaces.
          </p>
          <div className="flex items-center gap-2 text-white text-sm uppercase tracking-widest mt-4">
            <span>Scroll to explore</span>
            <ArrowDownRight size={16} className="animate-bounce" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
