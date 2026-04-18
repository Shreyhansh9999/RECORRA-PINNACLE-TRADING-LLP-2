
'use client';

import React from 'react';
import {Globe, Ship, ShieldCheck, Factory, Warehouse, Truck} from 'lucide-react';

const services = [
  {
    icon: Ship,
    title: 'Import Services',
    desc: 'Bringing premium raw materials from verified global suppliers directly to your doorstep.'
  },
  {
    icon: Globe,
    title: 'Export Services',
    desc: 'Connecting local manufacturers to international markets with ease and efficiency.'
  },
  {
    icon: Truck,
    title: 'Logistics & Shipping',
    desc: 'End-to-end strategic logistics management across sea, air, and land.'
  },
  {
    icon: Factory,
    title: 'Global Sourcing',
    desc: 'Expert intelligence in identifying and securing hard-to-find industrial grades.'
  },
  {
    icon: ShieldCheck,
    title: 'Documentation & Compliance',
    desc: 'Full regulatory support ensuring all international trading standards are met flawlessly.'
  }
];

const steps = [
  {title: 'Sourcing', icon: Globe},
  {title: 'Processing', icon: Factory},
  {title: 'Shipping', icon: Ship},
  {title: 'Delivery', icon: Warehouse}
];

export function ServicesSection() {
  return (
    <section id="services" className="section-spacing bg-brand-greyDark text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center space-y-4 mb-20">
          <h3 className="text-brand-gold font-medium tracking-[0.2em] uppercase text-sm">Our Operations</h3>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold">Strategic Industrial Services</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="p-10 border border-white/10 hover:border-brand-gold/50 transition-all group bg-white/[0.02]">
              <service.icon className="text-brand-gold mb-6 group-hover:scale-110 transition-transform" size={40} />
              <h4 className="text-xl font-headline font-semibold mb-4 text-white group-hover:text-brand-gold transition-colors">{service.title}</h4>
              <p className="text-white/60 text-sm leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-32">
          <h4 className="text-center font-headline text-2xl mb-12 italic text-brand-gold">Optimized Workflow</h4>
          <div className="relative flex flex-col md:flex-row justify-between items-center max-w-5xl mx-auto gap-8 md:gap-0">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-[1px] bg-white/10 -translate-y-1/2 z-0" />
            
            {steps.map((step, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center group">
                <div className="w-16 h-16 rounded-full bg-brand-gold text-brand-greyDark flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(201,163,78,0.3)]">
                  <step.icon size={28} />
                </div>
                <span className="font-medium tracking-widest text-sm uppercase text-white group-hover:text-brand-gold transition-colors">{step.title}</span>
                <span className="text-[10px] text-white/30 mt-1">Step 0{idx + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
