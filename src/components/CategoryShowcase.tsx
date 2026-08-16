'use client';

const categories = [
  { title: 'The Saree Room', subtitle: 'Explore Heritage', image: 'https://images.pexels.com/photos/37054318/pexels-photo-37054318.jpeg?w=600&h=800&fit=crop', bg: 'bg-brand-cream' },
  { title: 'Lumina Men', subtitle: 'The Modern Indian', image: 'https://images.pexels.com/photos/31371016/pexels-photo-31371016.png?w=600&h=800&fit=crop', bg: 'bg-brand-red' },
  { title: 'Adornments', subtitle: 'Shop Accessories', image: 'https://images.pexels.com/photos/16219584/pexels-photo-16219584.jpeg?w=600&h=800&fit=crop', bg: 'bg-brand-pink' },
];

export default function CategoryShowcase() {
  return (
    <section className="py-12 md:py-24 px-6 md:px-[60px]">
      <div className="max-w-[1445px] mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 md:mb-16 border-b border-text-dark/10 pb-8 md:pb-10 gap-4">
          <div className="space-y-2 md:space-y-4">
            <h2 className="text-[10px] md:text-[12px] font-bold uppercase tracking-[0.4em] text-text-dark/60">Curated Categories</h2>
            <p className="text-[28px] md:text-[40px] font-light tracking-tight">Essential Collections</p>
          </div>
          <a href="#" className="text-[11px] md:text-[12px] font-bold uppercase tracking-[0.2em] border-b border-text-dark/30 pb-1 hover:border-brand-green transition-all">
            View All
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[10px]">
          {categories.map((cat, i) => (
            <div key={i} className={`group relative aspect-[3/4] overflow-hidden ${cat.bg}`}>
              <img src={cat.image} alt={cat.title} className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 to-transparent flex flex-col justify-end p-10">
                <h3 className="text-3xl font-light mb-4">{cat.title}</h3>
                <p className="text-[12px] font-bold uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity">{cat.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
