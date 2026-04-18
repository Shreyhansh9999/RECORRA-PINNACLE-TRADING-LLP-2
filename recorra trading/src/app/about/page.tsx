
import React from 'react';
import {Shield, Target, Eye} from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="pt-24 min-h-screen">
      {/* Header */}
      <section className="bg-brand-greyDark text-white py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-gold/5 -skew-x-12 translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <h1 className="text-6xl md:text-8xl font-headline font-bold text-white mb-8">About Pinnacle</h1>
          <p className="text-brand-gold text-xl md:text-2xl font-light tracking-widest uppercase">
            SREE RECORRA PINNACLE TRADING LLP
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section-spacing bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-10">
            <div className="space-y-4">
              <h2 className="text-4xl font-headline font-bold text-brand-greyDark">Our Industrial Legacy</h2>
              <div className="w-20 h-1 bg-brand-gold" />
            </div>
            <p className="text-brand-greyDark/60 text-lg leading-relaxed">
              Founded on the principles of Operational Intelligence and Strategic Logistics, we have grown from a local sourcing house into a global powerhouse in the metal trading industry. We specialize in bulk movements of steel, aluminum, copper, and specialized industrial scrap.
            </p>
            <p className="text-brand-greyDark/60 text-lg leading-relaxed">
              Our partners trust us because we navigate the complexities of international trade with total transparency and unmatched speed. At Pinnacle, industrial resilience isn't just a tagline—it's how we build lasting infrastructure for the future.
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-8">
            <div className="p-8 border-l-4 border-brand-gold bg-black/5 space-y-4">
              <div className="flex items-center space-x-4">
                <Target className="text-brand-gold" size={32} />
                <h3 className="text-2xl font-headline font-bold">Our Mission</h3>
              </div>
              <p className="text-brand-greyDark/70 italic leading-relaxed">
                To deliver premium industrial materials with absolute transparency, reliability, and precision across every global border.
              </p>
            </div>
            <div className="p-8 border-l-4 border-brand-gold bg-black/5 space-y-4">
              <div className="flex items-center space-x-4">
                <Eye className="text-brand-gold" size={32} />
                <h3 className="text-2xl font-headline font-bold">Our Vision</h3>
              </div>
              <p className="text-brand-greyDark/70 italic leading-relaxed">
                To become the undisputed global leader in metal trading, recognized for setting the gold standard in logistics and ethical commerce.
              </p>
            </div>
            <div className="p-8 border-l-4 border-brand-gold bg-black/5 space-y-4">
              <div className="flex items-center space-x-4">
                <Shield className="text-brand-gold" size={32} />
                <h3 className="text-2xl font-headline font-bold">Our Values</h3>
              </div>
              <ul className="grid grid-cols-2 gap-4">
                <li className="flex items-center space-x-2 text-brand-greyDark/80 font-bold tracking-widest uppercase text-xs">
                  <span className="w-2 h-2 rounded-full bg-brand-gold" />
                  <span>Trust</span>
                </li>
                <li className="flex items-center space-x-2 text-brand-greyDark/80 font-bold tracking-widest uppercase text-xs">
                  <span className="w-2 h-2 rounded-full bg-brand-gold" />
                  <span>Quality</span>
                </li>
                <li className="flex items-center space-x-2 text-brand-greyDark/80 font-bold tracking-widest uppercase text-xs">
                  <span className="w-2 h-2 rounded-full bg-brand-gold" />
                  <span>Commitment</span>
                </li>
                <li className="flex items-center space-x-2 text-brand-greyDark/80 font-bold tracking-widest uppercase text-xs">
                  <span className="w-2 h-2 rounded-full bg-brand-gold" />
                  <span>Resilience</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
