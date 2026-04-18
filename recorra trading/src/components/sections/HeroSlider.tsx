
'use client';

import React, {useState, useEffect} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {ChevronLeft, ChevronRight} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {PlaceHolderImages} from '@/lib/placeholder-images';

const slides = [
  {
    image: PlaceHolderImages.find(img => img.id === 'hero-steel-coils')?.imageUrl || '/images/steel-coils.jpg',
    hint: 'steel coils',
    title: 'Global Leaders in Metal Trading',
    subtext: 'High-grade steel coils and structural materials sourced for global industry',
    cta: 'Request a Quote',
    href: '/quote'
  },
  {
    image: PlaceHolderImages.find(img => img.id === 'hero-logistics')?.imageUrl || '/images/logistics.jpg',
    hint: 'cargo ship',
    title: 'Strategic Logistics & Global Reach',
    subtext: 'Seamless port logistics and international shipping operations',
    cta: 'Contact Us',
    href: '/contact'
  },
  {
    image: PlaceHolderImages.find(img => img.id === 'hero-scrap-metal')?.imageUrl || '/images/scrap-metal.jpg',
    hint: 'scrap yard',
    title: 'Sustainable Raw Materials',
    subtext: 'Quality industrial scrap metal and recycled materials',
    cta: 'Explore Products',
    href: '/#products'
  }
];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((current + 1) % slides.length);
  const prev = () => setCurrent((current - 1 + slides.length) % slides.length);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-brand-greyDark">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className="object-cover"
            priority={index === 0}
            data-ai-hint={slide.hint}
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <div className="max-w-4xl space-y-6">
              <h1 className="font-headline text-4xl md:text-7xl lg:text-8xl text-white font-bold tracking-tight transform transition-transform duration-1000 translate-y-0 opacity-100">
                {slide.title}
              </h1>
              <p className="text-xl md:text-2xl text-white/80 font-light tracking-wide">
                {slide.subtext}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-8">
                <Button asChild size="lg" className="bg-brand-gold hover:bg-brand-goldDark text-black px-10 py-8 text-lg rounded-none transition-all font-bold">
                  <Link href={slide.href}>{slide.cta}</Link>
                </Button>
                <Button asChild size="lg" className="bg-white hover:bg-brand-gold text-black px-10 py-8 text-lg rounded-none transition-all font-bold">
                  <Link href="https://wa.me/919133371000">WhatsApp Now</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Controls */}
      <button onClick={prev} className="absolute left-8 top-1/2 z-30 p-2 text-white/50 hover:text-brand-gold transition-colors">
        <ChevronLeft size={48} />
      </button>
      <button onClick={next} className="absolute right-8 top-1/2 z-30 p-2 text-white/50 hover:text-brand-gold transition-colors">
        <ChevronRight size={48} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex space-x-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-12 h-1 transition-all ${i === current ? 'bg-brand-gold' : 'bg-white/20'}`}
          />
        ))}
      </div>
    </section>
  );
}
