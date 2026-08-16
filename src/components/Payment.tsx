'use client';

const features = [
  { title: 'Zero-Interest EMI', desc: 'Split your luxury purchase into manageable monthly payments at no extra cost.', bg: 'bg-brand-red/30' },
  { title: 'COD Available', desc: 'Pay when you receive your order. Available across 25,000+ pin codes in India.', bg: 'bg-brand-pink/30' },
  { title: 'SSL Encrypted', desc: 'Your payment data is fully encrypted with bank-grade security protocols.', bg: 'bg-brand-cream/30' },
  { title: 'Easy Returns', desc: '15-day complimentary return policy for a stress-free shopping journey.', bg: 'bg-brand-green/10' },
];

export default function Payment() {
  return (
    <section className="py-16 md:py-24 px-5 md:px-[60px] bg-brand-cream/50">
      <div className="max-w-[1445px] mx-auto border border-text-dark/10 p-8 md:p-20 bg-white shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="space-y-6 md:space-y-8">
            <h2 className="text-[10px] md:text-[12px] font-bold uppercase tracking-[0.4em] text-text-dark/60">Secure Transactions</h2>
            <p className="text-[32px] md:text-[45px] font-light tracking-tight leading-[1.1]">
              Seamless Experience, <br className="hidden sm:block" />Global Standards.
            </p>
            <p className="text-text-dark/80 text-[15px] md:text-lg leading-relaxed max-w-md">
              We offer a secure, encrypted checkout experience tailored for the Indian landscape. Pay with ease using any of your preferred methods.
            </p>
            <div className="flex flex-wrap gap-6 pt-4 opacity-60">
              {['UPI', 'VISA', 'RPay', 'EMI'].map((method) => (
                <div key={method} className="flex flex-col items-center gap-2">
                  <div className="w-12 h-8 bg-text-dark/10 rounded flex items-center justify-center font-bold text-[10px]">{method}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[10px]">
            {features.map((feat, i) => (
              <div key={i} className={`${feat.bg} p-8 space-y-4`}>
                <h4 className="text-[12px] font-bold uppercase tracking-[0.2em]">{feat.title}</h4>
                <p className="text-[14px] text-text-dark/80 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
