'use client';
import { Check, Globe, ArrowLeftRight } from 'lucide-react';

const props = [
  { title: 'Quality Assured', desc: 'Each textile is lab-tested for longevity and color-fastness, ensuring your heritage piece lasts generations.', bg: 'bg-brand-red', icon: <Check className="w-6 h-6" /> },
  { title: 'Ethical Sourcing', desc: 'Direct-from-weaver partnerships ensure fair wages and direct reinvestment into weaving clusters across India.', bg: 'bg-brand-cream', icon: <Globe className="w-6 h-6" /> },
  { title: 'Global Reach', desc: 'Bespoke international logistics connecting Indian craftsmanship with over 40 countries worldwide.', bg: 'bg-brand-pink', icon: <ArrowLeftRight className="w-6 h-6" /> },
];

export default function ValueProps() {
  return (
    <section className="py-10 px-6 md:px-[30px]">
      <div className="max-w-[1505px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-[10px]">
        {props.map((prop, i) => (
          <div key={i} className={`${prop.bg} p-12 space-y-6`}>
            <div className="w-12 h-12 bg-text-dark/10 rounded-full flex items-center justify-center">
              {prop.icon}
            </div>
            <h4 className="text-[12px] font-bold uppercase tracking-[0.3em]">{prop.title}</h4>
            <p className="text-[16px] text-text-dark/90 leading-relaxed">{prop.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
