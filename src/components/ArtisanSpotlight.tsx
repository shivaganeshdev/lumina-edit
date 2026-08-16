'use client';

export default function ArtisanSpotlight() {
  return (
    <section className="w-full bg-brand-green py-16 md:py-24 px-5 md:px-[60px]">
      <div className="max-w-[1445px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
        <div className="space-y-8 md:space-y-12">
          <div className="space-y-3 md:space-y-4">
            <h2 className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.4em] text-text-light/50">Artisan Spotlight</h2>
            <p className="text-[38px] md:text-[80px] text-text-light leading-[1.1] md:leading-[1] font-light tracking-tighter">The Banaras Weave</p>
          </div>
          <p className="text-text-light/80 text-[18px] md:text-[20px] leading-relaxed max-w-[480px] font-light">
            A marriage of 14th-century weaving techniques and 21st-century architectural lines. Each piece in this limited drop takes 120 hours to craft.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#" className="text-center bg-brand-dark text-brand-green px-8 md:px-10 py-4 md:py-5 text-[11px] md:text-[12px] font-bold uppercase tracking-[0.2em] hover:bg-brand-cream transition-colors">
              Discover the Collection
            </a>
            <a href="#" className="text-center border border-text-light/30 text-text-light px-8 md:px-10 py-4 md:py-5 text-[11px] md:text-[12px] font-bold uppercase tracking-[0.2em] hover:bg-text-light hover:text-brand-green transition-all">
              Our Process
            </a>
          </div>
        </div>
        <div className="relative group">
          <div className="overflow-hidden rounded-[40px]">
            <img src="https://images.pexels.com/photos/8207648/pexels-photo-8207648.jpeg?w=800&h=1000&fit=crop" alt="Artisan Process" className="w-full h-auto grayscale-[0.1] group-hover:grayscale-0 transition-all duration-1000" />
          </div>
          <div className="absolute -bottom-10 -right-10 bg-brand-cream p-10 hidden md:block max-w-[280px] rounded-2xl shadow-xl">
            <p className="text-text-dark text-[14px] leading-relaxed italic">&quot;The thread is the storyteller. We just guide the narrative.&quot;</p>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] mt-4">— Master Weaver, Kabir Das</p>
          </div>
        </div>
      </div>
    </section>
  );
}
