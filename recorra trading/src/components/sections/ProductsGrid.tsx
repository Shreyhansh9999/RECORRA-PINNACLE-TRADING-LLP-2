
'use client';

import React from 'react';
import Image from 'next/image';
import {PlaceHolderImages} from '@/lib/placeholder-images';
import {ArrowRight} from 'lucide-react';
import Link from 'next/link';

const products = [
  {
    id: 'steel',
    name: 'Industrial Steel',
    desc: 'High-grade carbon and stainless steel coils, sheets, and structural beams.',
    use: 'Construction, Automotive, Infrastructure',
    image: '/images/steel.jpg',
    hint: 'steel coils'
  },
  {
    id: 'rods',
    name: 'Structural Steel Rods',
    desc: 'Precision bundles of metal rods, pipes, and structural components.',
    use: 'Engineering, Frameworks, Heavy Industry',
    image: '/images/steel-rods.jpg',
    hint: 'metal rods'
  },
  {
    id: 'aluminum',
    name: 'Precision Aluminum',
    desc: 'Lightweight, corrosion-resistant aluminum sheets and rolls.',
    use: 'Aerospace, Packaging, Electronics',
    image: '/images/aluminum.jpg',
    hint: 'aluminum sheets'
  },
  {
    id: 'copper',
    name: 'High-Purity Copper',
    desc: 'Industrial copper wire coils and electrical conductivity solutions.',
    use: 'Electrical Engineering, Plumbing, Solar',
    image: '/images/copper.jpg',
    hint: 'copper wire'
  },
  {
    id: 'scrap',
    name: 'Recycled Scrap Metals',
    desc: 'Quality ferrous and non-ferrous recycled materials and raw scrap.',
    use: 'Sustainable Manufacturing, Foundries',
    image: '/images/metal-scarp.jpg',
    hint: 'scrap metal'
  },
  {
    id: 'other',
    name: 'Specialty Industrial Metals',
    desc: 'Niche metals and custom alloys for specific technical needs.',
    use: 'Battery Tech, Specialty Coatings',
    image: '/images/specialty.jpg',
    hint: 'metal alloys'
  }
];

export function ProductsGrid() {
  return (
    <section id="products" className="section-spacing bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <h3 className="text-brand-gold font-medium tracking-[0.2em] uppercase text-sm">Industrial Portfolio</h3>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold text-brand-greyDark">Premium Metal Solutions</h2>
          </div>
          <p className="max-w-md text-brand-greyDark/60 leading-relaxed">
            We provide bulk availability of the world's most critical industrial metals, ensuring your operations remain resilient and cost-effective.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product) => (
            <div key={product.id} className="group relative overflow-hidden bg-white border border-black/5 hover:border-brand-gold/30 transition-all duration-500 shadow-sm hover:shadow-xl">
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  data-ai-hint={product.hint}
                />
                <div className="absolute inset-0 bg-brand-greyDark/0 group-hover:bg-brand-greyDark/20 transition-all duration-500" />
              </div>
              <div className="p-8 space-y-4">
                <h4 className="font-headline text-2xl font-bold text-brand-greyDark group-hover:text-brand-gold transition-colors">{product.name}</h4>
                <p className="text-sm text-brand-greyDark/60">{product.desc}</p>
                <div className="pt-4 border-t border-black/5">
                  <span className="text-[10px] uppercase tracking-widest text-brand-gold font-bold">Applications</span>
                  <p className="text-xs text-brand-greyDark/80 font-medium mt-1">{product.use}</p>
                </div>
                <Link href="/quote" className="inline-flex items-center text-sm font-bold text-brand-gold group-hover:gap-3 gap-2 transition-all pt-4">
                  GET A QUOTE <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
