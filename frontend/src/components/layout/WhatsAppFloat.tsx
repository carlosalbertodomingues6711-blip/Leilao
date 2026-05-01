"use client";

import React from 'react';
import { MessageCircle } from 'lucide-react';

export const WhatsAppFloat = () => {
  return (
    <a 
      href="https://wa.me/5511999999999" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center gap-3 group"
    >
      <div className="absolute right-full mr-4 bg-white text-gray-800 px-4 py-2 rounded-xl text-[10px] font-black uppercase shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
         Falar com Atendimento
      </div>
      <MessageCircle className="w-8 h-8" />
    </a>
  );
};
