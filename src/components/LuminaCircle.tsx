'use client';

export default function LuminaCircle() {
  return (
    <section className="py-16 md:py-24 px-5 md:px-[60px]">
      <div className="max-w-[1445px] mx-auto bg-brand-green text-text-light rounded-[32px] md:rounded-[40px] overflow-hidden flex flex-col lg:flex-row">
        <div className="lg:w-1/2 p-10 md:p-20 space-y-6 md:space-y-8 flex flex-col justify-center">
          <h2 className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.4em] text-text-light/50">Membership</h2>
          <p className="text-[36px] md:text-[50px] font-light tracking-tight leading-none">The Lumina Circle</p>
          <p className="text-text-light/70 text-[16px] md:text-lg leading-relaxed max-w-md">
            An invite-only membership for our patrons. Early access to limited drops, complimentary artisanal tailoring, and private studio viewings.
          </p>
          <div className="pt-4 md:pt-6">
            <button className="w-full sm:w-auto bg-brand-dark text-brand-green px-10 md:px-12 py-4 md:py-5 text-[11px] md:text-[12px] font-bold uppercase tracking-[0.2em] hover:bg-brand-cream transition-colors">
              Apply for Membership
            </button>
          </div>
        </div>
        <div className="lg:w-1/2 relative min-h-[400px]">
          <img src="https://images.pexels.com/photos/6276002/pexels-photo-6276002.jpeg?w=800&h=600&fit=crop" alt="Artisan Tailoring" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-brand-green/20" />
        </div>
      </div>
    </section>
  );
}
