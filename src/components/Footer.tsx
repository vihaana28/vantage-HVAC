
import { ArrowUpRight } from 'lucide-react';

export const Footer = () => {
  return (
    <footer id="contact" className="bg-[#050505] pt-32 pb-8 px-6 md:px-12 relative overflow-hidden flex flex-col items-center">
      
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center justify-center text-center z-10">
        <h2 className="font-display text-[15vw] leading-none font-black uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 mb-12 hover:scale-105 transition-transform duration-700 cursor-none">
          LET'S TALK
        </h2>
        
        <p className="font-sans text-xl md:text-2xl text-white/60 max-w-2xl mb-12">
          Ready to upgrade your comfort? Contact us today to schedule a consultation with our climate engineers.
        </p>

        <a 
          href="mailto:contact@fullproofhvac.com"
          className="group relative flex items-center justify-center w-48 h-48 bg-brand-500 rounded-full text-black font-display font-bold uppercase tracking-widest text-lg hover:bg-white transition-colors duration-500 overflow-hidden"
          data-cursor-hover
        >
          <span className="relative z-10 flex items-center gap-2">
            Get Quote <ArrowUpRight size={24} className="group-hover:rotate-45 transition-transform duration-300" />
          </span>
        </a>
      </div>

      <div className="w-full mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 font-sans text-sm z-10">
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
        </div>
        <div>
          &copy; {new Date().getFullYear()} Full Proof HVAC. All rights reserved.
        </div>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>

      {/* Decorative background element */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[50vh] bg-brand-500/5 blur-[150px] rounded-full pointer-events-none" />
    </footer>
  );
};
