"use client";

import React from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

const YoutubeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>
);

export function Footer() {
  return (
    <footer className="bg-[#002e17] text-white pt-20 pb-10">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          
          {/* Brand & Social */}
          <div className="space-y-8 col-span-1 md:col-span-1">
            <div className="flex flex-col">
               <span className="text-3xl font-black leading-none tracking-tighter uppercase italic">AUTO LANDRINI</span>
               <span className="text-[10px] font-black text-[#00ff84] tracking-[0.5em] uppercase text-right">LEILÕES</span>
            </div>
            <p className="text-white/40 text-[10px] font-bold uppercase leading-relaxed tracking-wider">
               Líder em leilões de veículos recuperados, com total transparência, tecnologia e segurança para investidores e arrematantes.
            </p>
            <div className="flex gap-4">
               {[InstagramIcon, FacebookIcon, YoutubeIcon].map((Icon, i) => (
                  <button key={i} className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-[#00a859] transition-all group">
                     <div className="text-white/40 group-hover:text-white">
                        <Icon />
                     </div>
                  </button>
               ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-8">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#00ff84]">Navegação</h4>
            <ul className="space-y-4 text-[10px] font-bold text-white/60 uppercase tracking-widest">
              <li><a href="/" className="hover:text-white transition-colors">Início</a></li>
              <li><a href="/programacao" className="hover:text-white transition-colors">Programação</a></li>
              <li><a href="/como-funciona" className="hover:text-white transition-colors">Como Funciona</a></li>
              <li><a href="/sobre-nos" className="hover:text-white transition-colors">Sobre Nós</a></li>
              <li><a href="/fale-conosco" className="hover:text-white transition-colors">Fale Conosco</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-8">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#00ff84]">Atendimento</h4>
            <div className="space-y-4 text-[10px] font-bold text-white/60 uppercase tracking-widest">
               <p className="flex items-center gap-3"><Phone className="w-4 h-4 text-[#00ff84]"/> (11) 3003-0000</p>
               <p className="flex items-center gap-3"><Mail className="w-4 h-4 text-[#00ff84]"/> suporte@autolandrini.com.br</p>
               <p className="flex items-center gap-3"><MapPin className="w-4 h-4 text-[#00ff84]"/> São Paulo, SP - Unidade I</p>
            </div>
          </div>

          {/* Security */}
          <div className="space-y-8">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#00ff84]">Segurança</h4>
            <div className="bg-white/5 p-6 rounded-2xl border border-white/5 space-y-4">
               <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#00ff84] rounded-full flex items-center justify-center">
                     <span className="text-black font-black text-xs">S</span>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-tighter">Ambiente Seguro</span>
               </div>
               <p className="text-[9px] text-white/40 leading-relaxed uppercase font-bold">
                  Todos os seus dados são criptografados com certificados de segurança bancários de última geração.
               </p>
            </div>
          </div>

        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
           <p className="text-[9px] font-bold text-white/20 uppercase tracking-widest">
              © 2024 Auto Landrini Leilões. Todos os direitos reservados.
           </p>
           <div className="flex gap-8 text-[9px] font-bold text-white/20 uppercase tracking-widest">
              <a href="/termos" className="hover:text-white transition-colors">Termos de Uso</a>
              <a href="/privacidade" className="hover:text-white transition-colors">Privacidade</a>
              <a href="/cookies" className="hover:text-white transition-colors">Cookies</a>
           </div>
        </div>
      </div>
    </footer>
  );
}
