'use client';

import React from 'react';
import {MessageCircle} from 'lucide-react';

export function WhatsAppFab() {
  const whatsappUrl = 'https://wa.me/919133371000';

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white px-6 py-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
      aria-label="WhatsApp Us"
    >
      <MessageCircle size={28} />
      <span className="ml-3 font-bold text-sm uppercase tracking-wider">
        WhatsApp Now
      </span>
    </a>
  );
}
