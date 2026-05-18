

export const Marquee = () => {
  const text = "• RELIABLE • EFFICIENT • PRECISE • UNCOMPROMISING ";
  
  return (
    <section className="bg-brand-500 py-6 overflow-hidden flex items-center border-y border-white/10">
      <div className="flex whitespace-nowrap animate-marquee">
        {/* Repeat text multiple times to ensure seamless infinite scroll */}
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center">
            <span className="font-display text-4xl md:text-6xl font-bold uppercase tracking-widest text-black mr-4">
              {text}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
