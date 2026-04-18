import React from 'react';
import Link from 'next/link';
import {Mail, Phone, MapPin, Linkedin, Twitter, Facebook} from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-brand-greyDark text-white pt-20 pb-10 border-t border-brand-gold/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-6">
          <Link href="/" className="flex flex-col items-start group">
            <span className="font-headline text-base font-bold tracking-tight text-brand-gold leading-none">
              SREE RECORRA
            </span>
            <span className="font-headline text-2xl font-bold tracking-tight text-brand-gold">
              PINNACLE
            </span>
            <span className="text-[10px] font-medium tracking-[0.2em] text-white/80 uppercase">
              TRADING LLP
            </span>
          </Link>
          <p className="text-white/60 text-sm leading-relaxed max-w-xs">
            Operational Intelligence. Strategic Logistics. Industrial Resilience. Your trusted partner in global metal import-export.
          </p>
          <div className="flex space-x-4 pt-4">
            <Link href="#" className="p-2 border border-white/10 hover:border-brand-gold transition-colors text-white/40 hover:text-brand-gold">
              <Linkedin size={18} />
            </Link>
            <Link href="#" className="p-2 border border-white/10 hover:border-brand-gold transition-colors text-white/40 hover:text-brand-gold">
              <Twitter size={18} />
            </Link>
            <Link href="#" className="p-2 border border-white/10 hover:border-brand-gold transition-colors text-white/40 hover:text-brand-gold">
              <Facebook size={18} />
            </Link>
          </div>
        </div>

        <div>
          <h4 className="font-headline text-lg font-semibold text-brand-gold mb-8 uppercase tracking-widest">Navigation</h4>
          <ul className="space-y-4">
            <li><Link href="/about" className="text-white/60 hover:text-white transition-colors text-sm">About Company</Link></li>
            <li><Link href="/#products" className="text-white/60 hover:text-white transition-colors text-sm">Industrial Products</Link></li>
            <li><Link href="/#services" className="text-white/60 hover:text-white transition-colors text-sm">Global Services</Link></li>
            <li><Link href="/selector" className="text-white/60 hover:text-white transition-colors text-sm">AI Metal Selector</Link></li>
            <li><Link href="/quote" className="text-white/60 hover:text-white transition-colors text-sm">Request a Quote</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline text-lg font-semibold text-brand-gold mb-8 uppercase tracking-widest">Metals</h4>
          <ul className="space-y-4">
            <li><span className="text-white/60 text-sm">High-Grade Steel</span></li>
            <li><span className="text-white/60 text-sm">Precision Aluminum</span></li>
            <li><span className="text-white/60 text-sm">Industrial Copper</span></li>
            <li><span className="text-white/60 text-sm">Recycled Scrap Metals</span></li>
            <li><span className="text-white/60 text-sm">Specialty Alloys</span></li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline text-lg font-semibold text-brand-gold mb-8 uppercase tracking-widest">Contact Info</h4>
          <ul className="space-y-6">
            <li className="flex items-start space-x-4">
              <MapPin className="text-brand-gold shrink-0 mt-1" size={18} />
              <span className="text-white/60 text-sm">Prem Sagar, Lead Partner<br/>India Operations</span>
            </li>
            <li className="flex items-center space-x-4">
              <Phone className="text-brand-gold shrink-0" size={18} />
              <span className="text-white/60 text-sm">+91 9133371000</span>
            </li>
            <li className="flex items-center space-x-4">
              <Mail className="text-brand-gold shrink-0" size={18} />
              <a href="mailto:srptrading1000@gmail.com" className="text-white/60 text-sm hover:text-brand-gold transition-colors">
                srptrading1000@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-white/40 text-xs">
          © {new Date().getFullYear()} SREE RECORRA PINNACLE TRADING LLP. All Rights Reserved.
        </p>
        <div className="flex space-x-8">
          <Link href="#" className="text-white/40 hover:text-white transition-colors text-xs">Privacy Policy</Link>
          <Link href="#" className="text-white/40 hover:text-white transition-colors text-xs">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
