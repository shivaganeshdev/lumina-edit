'use client';

export default function Footer() {
  return (
    <footer className="bg-brand-dark border-t border-text-dark/10 pt-20 pb-10 px-6 md:px-[60px]">
      <div className="max-w-[1445px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="space-y-6">
          <h4 className="text-xl font-bold tracking-[0.3em] uppercase">Lumina</h4>
          <p className="text-[15px] text-text-dark/80 leading-relaxed max-w-[260px]">
            Redefining Indian luxury through minimalist design and heritage craftsmanship. Made for the modern global citizen.
          </p>
          <div className="flex gap-3 opacity-40 pt-4">
            <div className="w-10 h-6 bg-text-dark rounded-sm" />
            <div className="w-10 h-6 bg-text-dark rounded-sm" />
            <div className="w-10 h-6 bg-text-dark rounded-sm" />
          </div>
        </div>
        <div className="space-y-5">
          <h5 className="text-[12px] font-bold uppercase tracking-[0.2em]">Collections</h5>
          <ul className="space-y-3 text-[14px] text-text-dark/80">
            {['Heritage Sarees', 'Contemporary Tunics', 'Organic Menswear', 'Lumina Bridal'].map((item) => (
              <li key={item}><a href="#" className="hover:text-text-dark transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>
        <div className="space-y-5">
          <h5 className="text-[12px] font-bold uppercase tracking-[0.2em]">The Brand</h5>
          <ul className="space-y-3 text-[14px] text-text-dark/80">
            {['Our Story', 'Artisan Network', 'Sustainability', 'Contact'].map((item) => (
              <li key={item}><a href="#" className="hover:text-text-dark transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>
        <div className="space-y-6">
          <h5 className="text-[12px] font-bold uppercase tracking-[0.2em]">Newsletter</h5>
          <p className="text-[14px] text-text-dark/80">Join our inner circle for exclusive previews.</p>
          <div className="flex border-b border-text-dark/30 pb-2">
            <input type="email" placeholder="Email Address" className="bg-transparent text-[14px] outline-none w-full placeholder:text-text-dark/40" />
            <button className="text-[12px] font-bold uppercase tracking-[0.2em] hover:text-brand-green transition-colors">Join</button>
          </div>
        </div>
      </div>
      <div className="max-w-[1445px] mx-auto flex flex-col md:flex-row justify-between items-center pt-8 border-t border-text-dark/5 gap-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-dark/40">&copy; 2024 Lumina Edit. Handcrafted in India.</p>
        <div className="flex gap-6">
          {['Instagram', 'Journal', 'Privacy'].map((item) => (
            <a key={item} href="#" className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-dark/40 hover:text-text-dark">{item}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
