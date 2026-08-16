'use client';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Top Utility Bar */}
      <div className="w-full py-2.5 bg-brand-green text-text-light text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em]">Complimentary Shipping Across India on All Orders • Festive Returns Extended to 30 Days</p>
      </div>

      {/* Main Header */}
      <header className="w-full py-4 md:py-5 px-5 md:px-8 lg:px-[60px] flex justify-between items-center bg-brand-dark/95 backdrop-blur-md sticky top-0 z-50 border-b border-text-dark/10">
        <div className="flex items-center gap-6 md:gap-12">
          <a href="#" className="text-base sm:text-lg md:text-xl font-bold tracking-[0.15em] md:tracking-[0.3em] text-text-dark uppercase">
            Lumina<span className="text-brand-green">.</span>Edit
          </a>
          <nav className="hidden lg:flex items-center gap-10">
            {['The Festive Edit', 'Sarees', 'Menswear', 'The Studio'].map((link) => (
              <a key={link} href="#" className="text-[12px] font-bold uppercase tracking-[0.15em] text-text-dark/80 hover:text-text-dark transition-colors">
                {link}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4 md:gap-8">
          <div className="hidden sm:flex items-center gap-5 md:gap-6">
            <a href="#" className="text-[10px] md:text-[12px] font-bold uppercase tracking-[0.15em] text-text-dark/80 hover:text-text-dark">Search</a>
            <a href="#" className="text-[10px] md:text-[12px] font-bold uppercase tracking-[0.15em] text-text-dark/80 hover:text-text-dark">Bag (0)</a>
          </div>
          <button className="lg:hidden p-1.5 md:p-2 focus:outline-none" onClick={() => setMobileOpen(true)} aria-label="Open Menu">
            <Menu className="w-6 h-6 text-text-dark" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-brand-dark z-[100] flex flex-col transition-transform duration-500 ease-in-out ${mobileOpen ? 'translate-x-0' : 'translate-x-full'} lg:hidden`}>
        <div className="flex justify-between items-center py-4 px-5 border-b border-text-dark/10">
          <a href="#" className="text-lg font-bold tracking-[0.15em] text-text-dark uppercase">Lumina<span className="text-brand-green">.</span>Edit</a>
          <button className="p-2 focus:outline-none" onClick={() => setMobileOpen(false)}>
            <X className="w-6 h-6 text-text-dark" />
          </button>
        </div>
        <nav className="flex flex-col gap-8 p-10 mt-10">
          {['The Festive Edit', 'Sarees', 'Menswear', 'The Studio'].map((link) => (
            <a key={link} href="#" className="text-2xl font-light tracking-tight text-text-dark" onClick={() => setMobileOpen(false)}>
              {link}
            </a>
          ))}
          <div className="h-px bg-text-dark/10 w-full my-4" />
          <a href="#" className="text-[12px] font-bold uppercase tracking-[0.2em] text-text-dark/60">Search</a>
          <a href="#" className="text-[12px] font-bold uppercase tracking-[0.2em] text-text-dark/60">My Account</a>
          <a href="#" className="text-[12px] font-bold uppercase tracking-[0.2em] text-text-dark/60">Bag (0)</a>
        </nav>
        <div className="mt-auto p-10 bg-brand-cream/30">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-dark/40 mb-2">Support</p>
          <p className="text-[14px] text-text-dark/80 italic">Handcrafted Luxury. Worldwide Shipping.</p>
        </div>
      </div>
    </>
  );
}
