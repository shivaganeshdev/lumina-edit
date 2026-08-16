'use client';

const products = [
  { name: 'Noorani Silk Tunic', desc: 'Hand-spun Mulberry Silk', price: '₹14,500', image: 'https://images.pexels.com/photos/18444202/pexels-photo-18444202.jpeg?w=500&h=625&fit=crop' },
  { name: 'Ikat Drape Trousers', desc: 'Natural Indigo Dye', price: '₹8,900', image: 'https://images.pexels.com/photos/32256818/pexels-photo-32256818.jpeg?w=500&h=625&fit=crop' },
  { name: 'Solaris Brass Cuff', desc: 'Antique Gold Finish', price: '₹4,200', image: 'https://images.pexels.com/photos/30455745/pexels-photo-30455745.png?w=500&h=625&fit=crop' },
  { name: 'Studio Khadi Shirt', desc: 'Hand-woven Bengal Khadi', price: '₹6,500', image: 'https://images.pexels.com/photos/7624507/pexels-photo-7624507.jpeg?w=500&h=625&fit=crop' },
  { name: 'Dawn Mist Banaras Saree', desc: '100% Pure Zari', price: '₹42,000', image: 'https://images.pexels.com/photos/2103942/pexels-photo-2103942.jpeg?w=500&h=625&fit=crop' },
  { name: 'Slate Nehru Jacket', desc: 'Organic Linen Blend', price: '₹18,500', image: 'https://images.pexels.com/photos/12963970/pexels-photo-12963970.jpeg?w=500&h=625&fit=crop' },
  { name: 'Lotus Kalamkari Tunic', desc: 'Vegetable Dyes', price: '₹12,000', image: 'https://images.pexels.com/photos/31879663/pexels-photo-31879663.jpeg?w=500&h=625&fit=crop' },
  { name: 'Crescent Silver Drops', desc: '925 Sterling Silver', price: '₹3,500', image: 'https://images.pexels.com/photos/10417010/pexels-photo-10417010.jpeg?w=500&h=625&fit=crop' },
];

export default function ProductGrid() {
  return (
    <section id="shop" className="py-12 md:py-24 px-6 md:px-[60px]">
      <div className="max-w-[1445px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 md:mb-20 gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-[10px] md:text-[12px] font-bold uppercase tracking-[0.4em] text-text-dark/60">New Arrivals</h2>
            <p className="text-[28px] md:text-[40px] font-light tracking-tight">The Weekly Edit</p>
          </div>
          <div className="flex gap-3 md:gap-4">
            <button className="px-5 md:px-6 py-2 border border-text-dark/20 text-[10px] md:text-[12px] font-bold uppercase tracking-[0.2em] hover:bg-text-dark hover:text-text-light transition-all">Filter</button>
            <button className="px-5 md:px-6 py-2 border border-text-dark/20 text-[10px] md:text-[12px] font-bold uppercase tracking-[0.2em] hover:bg-text-dark hover:text-text-light transition-all">Sort</button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-[20px] gap-y-[60px]">
          {products.map((product, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="aspect-[4/5] bg-brand-cream overflow-hidden mb-6 relative">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <button className="absolute bottom-4 left-4 right-4 bg-brand-dark/90 py-3 text-[12px] font-bold uppercase tracking-[0.2em] translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                  Quick Add — {product.price}
                </button>
              </div>
              <div className="space-y-1">
                <h3 className="text-[14px] font-bold uppercase tracking-[0.1em]">{product.name}</h3>
                <p className="text-[14px] text-text-dark/80 italic">{product.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
