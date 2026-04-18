
'use client';

import React from 'react';
import Image from 'next/image';
import {PlaceHolderImages} from '@/lib/placeholder-images';

export function GlobalReach() {
  const logisticsImage = PlaceHolderImages.find(img => img.id === 'port-logistics')?.imageUrl || '/images/logistics.jpg';

  return (
    <section className="section-spacing bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <h3 className="text-brand-gold font-medium tracking-[0.2em] uppercase text-sm">International Presence</h3>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold text-brand-greyDark leading-tight">Connected Markets, Unified Resilience.</h2>
            <p className="text-brand-greyDark/60 leading-relaxed text-lg">
              Supplying bulk metals across multiple continents, our network spans major industrial hubs in Asia, Europe, and North America. Our logistical intelligence ensures your supply chain remains uninterrupted regardless of global volatility.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-6">
              <div className="space-y-2 border-l-2 border-brand-gold pl-6">
                <span className="text-4xl font-headline font-bold text-brand-greyDark">25+</span>
                <p className="text-xs uppercase tracking-widest font-bold text-brand-gold">Countries Supplied</p>
              </div>
              <div className="space-y-2 border-l-2 border-brand-gold pl-6">
                <span className="text-4xl font-headline font-bold text-brand-greyDark">500k</span>
                <p className="text-xs uppercase tracking-widest font-bold text-brand-gold">Tons Traded</p>
              </div>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-4 bg-brand-gold/5 rounded-full scale-95 group-hover:scale-105 transition-transform duration-1000" />
            <div className="relative aspect-[4/3] overflow-hidden shadow-2xl">
              <Image
                src={logisticsImage}
                alt="Global Shipping Terminal"
                fill
                className="object-cover"
                data-ai-hint="port logistics"
              />
              <div className="absolute inset-0 bg-brand-gold/10 mix-blend-multiply" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
