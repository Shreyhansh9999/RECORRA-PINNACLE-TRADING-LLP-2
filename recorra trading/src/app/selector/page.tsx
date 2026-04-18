
'use client';

import React from 'react';
import {AISelectorTool} from '@/components/sections/AISelectorTool';
import Image from 'next/image';

export default function SelectorPage() {
  return (
    <div className="pt-24 min-h-screen">
      {/* Header */}
      <section className="bg-brand-greyDark text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image 
            src="/images/steel-coils.jpg" 
            alt="Industrial Metals Warehouse" fill className="object-cover" 
            data-ai-hint="steel warehouse"
          />
        </div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center space-y-4">
          <h1 className="text-5xl md:text-7xl font-headline font-bold">Industrial Intelligence</h1>
          <p className="text-brand-gold text-lg md:text-xl font-light uppercase tracking-widest">
            AI-DRIVEN METAL SELECTION & ANALYSIS
          </p>
        </div>
      </section>

      <div className="bg-white">
        <AISelectorTool />
      </div>

      <section className="section-spacing bg-brand-greyDark text-white">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <h3 className="text-brand-gold font-medium tracking-[0.2em] uppercase text-sm">How it works</h3>
          <h2 className="text-4xl font-headline font-bold">The Science of Selection</h2>
          <p className="text-white/60 leading-relaxed text-lg">
            Our proprietary AI model is trained on global metallurgy standards and SREE RECORRA's specific inventory catalogs. By matching tensile strength, thermal conductivity, and chemical resistance requirements to our stock of coils, rods, and sheets, we ensure your project is built on the most efficient foundation possible.
          </p>
        </div>
      </section>
    </div>
  );
}
