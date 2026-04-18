import React from 'react';
import {Phone, Mail, MessageCircle, MapPin, Clock, Users} from 'lucide-react';
import {Button} from '@/components/ui/button';
import Link from 'next/link';

export default function ContactPage() {
  const partners = [
    {name: 'Prem Sagar', role: 'Managing Partner'},
    {name: 'Rupesh Kumar', role: 'Partner'},
    {name: 'Sreekanth', role: 'Partner'}
  ];

  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Hero Header */}
      <section className="bg-brand-greyDark text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-gold/5 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-6">
          <h1 className="text-5xl md:text-7xl font-headline font-bold">Contact Our Experts</h1>
          <p className="text-brand-gold text-lg md:text-xl font-light uppercase tracking-widest">
            SREE RECORRA PINNACLE TRADING LLP
          </p>
        </div>
      </section>

      <section className="section-spacing">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-4xl font-headline font-bold text-brand-greyDark">Direct Channels</h2>
              <p className="text-brand-greyDark/60 leading-relaxed">
                Connect with our trade desk for immediate pricing and availability updates.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 border border-black/5 bg-brand-gold/5 space-y-4">
                <Phone className="text-brand-gold" size={32} />
                <h4 className="text-xl font-headline font-bold uppercase tracking-tight">Call Us</h4>
                <p className="text-brand-gold font-bold text-lg">+91 9133371000</p>
                <p className="text-xs text-brand-greyDark/40">Available 24/7 for urgent bulk supply queries.</p>
              </div>
              <div className="p-8 border border-black/5 bg-brand-gold/5 space-y-4">
                <Mail className="text-brand-gold" size={32} />
                <h4 className="text-xl font-headline font-bold uppercase tracking-tight">Email Us</h4>
                <a href="mailto:srptrading1000@gmail.com" className="text-brand-greyDark/80 font-bold text-lg hover:text-brand-gold transition-colors block">
                  srptrading1000@gmail.com
                </a>
                <p className="text-xs text-brand-greyDark/40">Inquiries and documentation support.</p>
              </div>
            </div>

            <div className="p-8 border-l-4 border-brand-gold bg-brand-greyDark text-white space-y-6">
              <div className="flex items-center space-x-4">
                <MessageCircle size={32} className="text-brand-gold" />
                <h4 className="text-2xl font-headline font-bold">WhatsApp Trade Desk</h4>
              </div>
              <p className="text-white/60">The fastest way to receive current market pricing and stock lists.</p>
              <Button asChild className="w-full bg-brand-gold hover:bg-brand-goldDark text-brand-greyDark h-14 rounded-none font-bold">
                <Link href="https://wa.me/919133371000">START CHAT NOW</Link>
              </Button>
            </div>
          </div>

          <div className="space-y-12">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-brand-gold font-bold uppercase tracking-widest text-xs">
                <Users size={16} />
                <span>Our Leadership</span>
              </div>
              <h2 className="text-4xl font-headline font-bold text-brand-greyDark">Executive Partners</h2>
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              {partners.map((p, idx) => (
                <div key={idx} className="flex items-center justify-between p-6 border border-black/5 hover:border-brand-gold/50 transition-all group">
                  <div>
                    <h4 className="text-xl font-headline font-bold text-brand-greyDark group-hover:text-brand-gold transition-colors">{p.name}</h4>
                    <p className="text-brand-greyDark/40 text-sm uppercase tracking-widest font-medium">{p.role}</p>
                  </div>
                  <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center text-brand-greyDark/20 group-hover:border-brand-gold group-hover:text-brand-gold transition-all">
                    <Users size={20} />
                  </div>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="space-y-4 pt-10">
              <div className="flex items-center space-x-2 text-brand-gold font-bold uppercase tracking-widest text-xs">
                <MapPin size={16} />
                <span>Headquarters</span>
              </div>
              <div className="aspect-video bg-black/5 flex items-center justify-center border border-dashed border-black/10 relative overflow-hidden group">
                <p className="text-brand-greyDark/40 font-headline italic">Strategic Operations Location (Map Placeholder)</p>
                <div className="absolute inset-0 bg-brand-gold/5 group-hover:bg-transparent transition-all pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}