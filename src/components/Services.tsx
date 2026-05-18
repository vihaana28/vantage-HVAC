import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const services = [
  {
    id: '01',
    title: 'Advanced Cooling',
    description: 'Precision air conditioning systems designed for optimal energy efficiency and whisper-quiet operation. We keep you cool when it matters most.',
    image: 'https://images.unsplash.com/photo-1617885542691-325b34ce28fa?q=80&w=1500&auto=format&fit=crop',
    color: 'from-blue-600/20 to-transparent'
  },
  {
    id: '02',
    title: 'Precision Heating',
    description: 'Bespoke heating solutions that deliver consistent, enveloping warmth. From heat pumps to radiant flooring, we design for absolute comfort.',
    image: 'https://images.unsplash.com/photo-1499915849503-63304d7c58d0?q=80&w=1500&auto=format&fit=crop',
    color: 'from-red-600/20 to-transparent'
  },
  {
    id: '03',
    title: 'Commercial HVAC',
    description: 'Robust climate architectures for enterprise spaces. We ensure your workforce and clients experience perfectly regulated environments.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1500&auto=format&fit=crop',
    color: 'from-neutral-600/20 to-transparent'
  },
  {
    id: '04',
    title: 'Preventative Care',
    description: 'Proactive maintenance programs that extend system longevity and prevent catastrophic failures before they occur.',
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=1500&auto=format&fit=crop',
    color: 'from-brand-600/20 to-transparent'
  }
];

export const Services = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="services" className="relative min-h-screen bg-[#050505] py-32 flex items-center">
      
      {/* Background Image Sticky Container */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeIdx}
            src={services[activeIdx].image}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.3, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full object-cover filter grayscale"
          />
        </AnimatePresence>
        <div className={`absolute inset-0 bg-gradient-to-t ${services[activeIdx].color}`} />
        <div className="absolute inset-0 bg-[#050505]/60" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 w-full">
        <div className="mb-16">
          <h2 className="font-display text-sm uppercase tracking-[0.3em] text-white/50 mb-4">Our Expertise</h2>
          <h3 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tighter">
            Climate <span className="text-stroke">Solutions</span>
          </h3>
        </div>

        <div className="flex flex-col w-full border-t border-white/10">
          {services.map((service, idx) => (
            <div 
              key={service.id}
              className="group border-b border-white/10 py-8 cursor-none relative"
              onMouseEnter={() => setActiveIdx(idx)}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-12">
                <div className="flex items-baseline gap-6 w-full md:w-1/2">
                  <span className="font-sans text-sm text-white/30 group-hover:text-white transition-colors duration-300">
                    {service.id}
                  </span>
                  <h4 className="font-display text-3xl md:text-5xl font-bold uppercase tracking-tighter group-hover:translate-x-4 transition-transform duration-500 ease-out">
                    {service.title}
                  </h4>
                </div>
                
                <div className="hidden md:block w-full md:w-1/2 overflow-hidden max-h-0 group-hover:max-h-96 transition-all duration-700 ease-in-out opacity-0 group-hover:opacity-100">
                  <p className="font-sans text-white/70 text-lg md:text-xl md:pl-12">
                    {service.description}
                  </p>
                </div>
              </div>
              
              <div className="md:hidden overflow-hidden max-h-0 group-hover:max-h-96 transition-all duration-700 ease-in-out opacity-0 group-hover:opacity-100 mt-4">
                <p className="font-sans text-white/70 text-base">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
