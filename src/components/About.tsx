import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const textY = useTransform(scrollYProgress, [0, 1], ['20%', '-20%']);
  const imageY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  return (
    <section id="about" ref={containerRef} className="py-32 px-6 md:px-12 bg-[#050505] relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12">
      
      {/* Text Content */}
      <motion.div style={{ y: textY }} className="w-full md:w-1/2 z-10">
        <h2 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tighter mb-8">
          The Standard of <br/>
          <span className="text-stroke">Comfort</span>
        </h2>
        <div className="font-sans text-lg md:text-xl text-white/70 max-w-xl space-y-6">
          <p>
            At Full Proof HVAC, we believe your environment should be invisible. No hot spots. No cold drafts. Just absolute, perfectly calibrated comfort.
          </p>
          <p>
            With over 15 years of mastery in climate control, we deliver bespoke heating and cooling architectures designed for modern living and cutting-edge workspaces.
          </p>
        </div>
        
        <div className="mt-12 flex gap-12">
          <div>
            <div className="font-display text-4xl md:text-5xl font-bold">15+</div>
            <div className="font-sans text-sm text-white/50 uppercase tracking-widest mt-2">Years Exp.</div>
          </div>
          <div>
            <div className="font-display text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-red-500">24/7</div>
            <div className="font-sans text-sm text-white/50 uppercase tracking-widest mt-2">Support</div>
          </div>
        </div>
      </motion.div>

      {/* Image Reveal */}
      <div className="w-full md:w-1/2 h-[60vh] md:h-[80vh] overflow-hidden relative rounded-sm">
        <motion.div 
          style={{ y: imageY, scale: 1.1 }}
          className="absolute inset-0 w-full h-full"
        >
          <img 
            src="https://images.unsplash.com/photo-1558227691-41ea78d1f631?q=80&w=1500&auto=format&fit=crop" 
            alt="Industrial Fan"
            className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
          />
        </motion.div>
      </div>

    </section>
  );
};
