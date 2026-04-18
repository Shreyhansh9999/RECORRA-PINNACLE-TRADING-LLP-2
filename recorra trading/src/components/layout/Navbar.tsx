'use client';

import React, {useState, useEffect} from 'react';
import Link from 'next/link';
import {Menu, X, Phone} from 'lucide-react';
import {cn} from '@/lib/utils';
import {Button} from '@/components/ui/button';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    {name: 'Home', href: '/'},
    {name: 'About Us', href: '/about'},
    {name: 'Products', href: '/#products'},
    {name: 'Services', href: '/#services'},
    {name: 'AI Selector', href: '/selector'},
    {name: 'Contact', href: '/contact'},
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 md:px-12',
        isScrolled
          ? 'bg-brand-greyDark/95 backdrop-blur-md py-4 border-b border-brand-gold/20 shadow-lg'
          : 'bg-transparent py-6'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex flex-col items-start group">
          <span className="font-headline text-lg md:text-xl font-bold tracking-tight text-brand-gold leading-none">
            SREE RECORRA
          </span>
          <span className="font-headline text-2xl md:text-3xl font-bold tracking-tight text-brand-gold">
            PINNACLE
          </span>
          <span className="text-[10px] md:text-xs font-medium tracking-[0.2em] text-white/80 uppercase">
            TRADING LLP
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-white/90 hover:text-brand-gold transition-colors tracking-wide uppercase"
            >
              {link.name}
            </Link>
          ))}
          <Button asChild className="bg-brand-gold hover:bg-brand-goldDark text-black border-none rounded-none px-6 font-bold">
            <Link href="/quote">REQUEST QUOTE</Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'lg:hidden absolute top-full left-0 right-0 bg-brand-greyDark border-b border-brand-gold/30 transition-all duration-300 overflow-hidden',
          isMobileMenuOpen ? 'max-h-screen py-8' : 'max-h-0'
        )}
      >
        <div className="flex flex-col items-center space-y-6 px-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-lg font-medium text-white/90 hover:text-brand-gold transition-colors uppercase"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Button asChild className="w-full bg-brand-gold hover:bg-brand-goldDark text-black border-none rounded-none py-6 font-bold">
            <Link href="/quote" onClick={() => setIsMobileMenuOpen(false)}>
              REQUEST QUOTE
            </Link>
          </Button>
          <div className="flex items-center text-brand-gold pt-4">
            <Phone className="mr-2 h-4 w-4" />
            <span className="text-sm font-medium">+91 9133371000</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
