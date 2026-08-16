'use client';
import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const slides = [
  'https://images.pexels.com/photos/19989395/pexels-photo-19989395.jpeg?w=1500&h=800&fit=crop',
  'https://images.pexels.com/photos/29555397/pexels-photo-29555397.jpeg?w=1500&fit=crop',
  'https://images.pexels.com/photos/8112217/pexels-photo-8112217.jpeg?w=1500&h=800&fit=crop',
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full flex justify-center bg-brand-dark overflow-hidden">
      <div className="w-full max-w-[1505px] p-0 md:p-6 lg:p-[30px] flex flex-col gap-0 md:gap-[10px]">
        {/* Hero Image Slider */}
        <div className="w-full h-[450px] sm:h-[550px] md:h-[700px] relative overflow-hidden">
          {slides.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`Luxury Indian Fashion ${i + 1}`}
              className={`absolute inset-0 w-full h-full object-cover grayscale-[0.2] transition-opacity duration-[1500ms] ease-in-out ${
                i === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-brand-dark/10 z-20" />
          <div className="absolute bottom-10 left-10 md:left-20 z-30">
            <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-text-dark/80 bg-brand-dark/80 backdrop-blur-sm px-6 py-3">
              Festive Edit &apos;24 — Now Live
            </span>
          </div>
        </div>

        {/* Bottom 3-Block Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[740fr_380fr_324fr] gap-0 md:gap-[10px] w-full lg:min-h-[430px]">
          {/* Title Block */}
          <div className="bg-brand-red p-10 md:p-14 flex flex-col justify-center lg:justify-between items-start min-h-[320px] lg:min-h-0">
            <h1 className="text-text-dark text-[42px] sm:text-[60px] md:text-[80px] lg:text-[95px] leading-[0.95] md:leading-[0.9] font-light max-w-[660px] tracking-tighter">
              Modern Silhouettes. <br className="hidden sm:block" />Ancient Roots.
            </h1>
            <p className="text-[12px] font-bold uppercase tracking-[0.25em] text-text-dark/60 mt-8 md:mt-0">
              The Contemporary Collective
            </p>
          </div>

          {/* Philosophy & CTA Block */}
          <div className="bg-brand-cream flex flex-col min-h-[300px] lg:min-h-0">
            <div className="p-10 md:p-12 flex-grow flex items-center">
              <p className="text-text-dark text-[20px] md:text-[24px] leading-[1.3] font-normal max-w-[280px]">
                Minimalist Indian wear designed for the discerning global aesthetic. Handwoven by master artisans.
              </p>
            </div>
            <a href="#shop" className="bg-brand-green text-text-light flex items-center justify-between px-8 py-10 lg:py-8 group hover:brightness-110 transition-all duration-300">
              <span className="text-[18px] md:text-[20px] font-medium uppercase tracking-widest">Shop The Edit</span>
              <ArrowUpRight className="w-8 h-8 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>

          {/* Stat Block */}
          <div className="bg-brand-pink border-[1.6px] border-white/20 p-10 md:p-12 flex flex-col justify-center lg:justify-between min-h-[250px] lg:min-h-0">
            <div>
              <span className="text-text-dark text-[60px] md:text-[100px] leading-[1] font-light tracking-[-0.05em]">400+</span>
            </div>
            <p className="text-text-dark text-[18px] md:text-[20px] leading-[1.3] font-normal mt-4 lg:mt-0">
              Generational artisans supported across weaving clusters.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
