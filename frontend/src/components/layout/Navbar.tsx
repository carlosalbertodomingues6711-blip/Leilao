"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, User, Menu, Phone, Mail } from 'lucide-react';

export function Navbar() {
  const pathname = usePathname();

  // SVGs Customizados para evitar erros de biblioteca
  const InstagramIcon = () => (
    <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
  );

  const FacebookIcon = () => (
    <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
  );

  const YoutubeIcon = () => (
    <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.11 1 12 1 12s0 3.89.42 5.58a2.78 2.78 0 0 0 1.94 2c1.72.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.89 23 12 23 12s0-3.89-.42-5.58z"></path><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"></polygon></svg>
  );

  return (
    <nav className="w-full bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm font-nunito">
      {/* Top Bar Landrini */}
      <div className="bg-[#004d26] text-white py-2 px-4 hidden md:block">
        <div className="container mx-auto max-w-7xl flex justify-between items-center text-[10px] font-black uppercase tracking-widest font-roboto">
          <div className="flex gap-6">
            <span className="flex items-center gap-2"><Phone className="w-3 h-3" /> (14) 3814-1117</span>
            <span className="flex items-center gap-2"><Mail className="w-3 h-3" /> contato@autolandrini.com</span>
          </div>
          <div className="flex gap-4">
             <a href="#" className="hover:text-[#00a859] transition-colors"><InstagramIcon /></a>
             <a href="#" className="hover:text-[#00a859] transition-colors"><FacebookIcon /></a>
             <a href="#" className="hover:text-[#00a859] transition-colors"><YoutubeIcon /></a>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-4 max-w-7xl flex justify-between items-center">
        <Link href="/" className="flex flex-col leading-none">
          <span className="text-[#004d26] text-2xl font-black italic tracking-tighter">AUTO</span>
          <span className="text-[#00a859] text-2xl font-black italic tracking-tighter -mt-1">LANDRINI</span>
          <span className="text-[7px] font-black text-gray-400 tracking-[0.3em] uppercase">Leilões de Veículos</span>
        </Link>

        <div className="hidden lg:flex items-center gap-8 text-[11px] font-black uppercase tracking-widest text-gray-400 font-roboto">
          <Link href="/" className={`${pathname === '/' ? 'text-[#00a859]' : 'hover:text-[#00a859]'} transition-colors`}>Início</Link>
          <Link href="/sobre" className="hover:text-[#00a859] transition-colors">Sobre Nós</Link>
          <Link href="/contato" className="hover:text-[#00a859] transition-colors">Fale Conosco</Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/registro" className="hidden md:block bg-[#00a859] text-white px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-black hover:scale-105 transition-all shadow-lg shadow-green-100 font-roboto">
            Cadastre-se
          </Link>
          <Link href="/login" className="flex items-center gap-2 text-[10px] font-black text-[#00a859] uppercase tracking-widest hover:text-[#004d26] transition-all font-roboto">
            <User className="w-4 h-4" />
            Login
          </Link>
          <button className="lg:hidden p-2 text-gray-400">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
}
