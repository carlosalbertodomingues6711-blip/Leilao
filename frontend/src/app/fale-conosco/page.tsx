"use client";

import React from 'react';
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Phone, Mail, MapPin, Send, MessageCircle } from "lucide-react";

export default function FaleConoscoPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />

      <main className="flex-grow py-24 container mx-auto px-4">
        <div className="text-center mb-16">
           <h1 className="text-4xl md:text-6xl font-black text-primary uppercase tracking-tighter">Fale Conosco</h1>
           <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] mt-4">Estamos prontos para te atender</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 max-w-6xl mx-auto">
           {/* Form Section */}
           <div className="bg-gray-50 p-12 rounded-[3rem] border border-gray-100 shadow-sm">
              <form className="space-y-6">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-primary uppercase ml-1">Nome Completo</label>
                    <input type="text" className="w-full bg-white border border-gray-200 py-4 px-6 rounded-2xl outline-none focus:border-primary/20 text-xs font-bold" placeholder="Digite seu nome" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-primary uppercase ml-1">E-mail</label>
                    <input type="email" className="w-full bg-white border border-gray-200 py-4 px-6 rounded-2xl outline-none focus:border-primary/20 text-xs font-bold" placeholder="seu@email.com" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-primary uppercase ml-1">Mensagem</label>
                    <textarea rows={5} className="w-full bg-white border border-gray-200 py-4 px-6 rounded-2xl outline-none focus:border-primary/20 text-xs font-bold resize-none" placeholder="Como podemos ajudar?"></textarea>
                 </div>
                 <button className="w-full bg-primary text-white py-5 rounded-2xl font-black uppercase text-xs shadow-xl shadow-primary/20 flex items-center justify-center gap-3 hover:scale-[1.02] transition-all">
                    Enviar Mensagem
                    <Send className="w-4 h-4" />
                 </button>
              </form>
           </div>

           {/* Info Section */}
           <div className="space-y-12">
              <div className="space-y-8">
                 <div className="flex items-start gap-6">
                    <div className="w-14 h-14 bg-primary text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
                       <Phone className="w-6 h-6" />
                    </div>
                    <div>
                       <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-1">Telefone</h4>
                       <p className="text-lg font-black text-gray-800 tracking-tighter">(11) 9999-9999</p>
                    </div>
                 </div>

                 <div className="flex items-start gap-6">
                    <div className="w-14 h-14 bg-accent text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-accent/20">
                       <Mail className="w-6 h-6" />
                    </div>
                    <div>
                       <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-1">E-mail</h4>
                       <p className="text-lg font-black text-gray-800 tracking-tighter">contato@autolandrini.com</p>
                    </div>
                 </div>

                 <div className="flex items-start gap-6">
                    <div className="w-14 h-14 bg-gray-100 text-gray-500 rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
                       <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                       <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-1">Endereço</h4>
                       <p className="text-sm font-bold text-gray-500 uppercase leading-relaxed">São Bernardo do Campo, SP - Brasil</p>
                    </div>
                 </div>
              </div>

              <div className="pt-8 border-t border-gray-100">
                 <a href="#" className="flex items-center gap-4 bg-green-500 text-white p-6 rounded-3xl shadow-xl shadow-green-500/20 hover:scale-[1.02] transition-all group">
                    <div className="bg-white/20 p-3 rounded-xl group-hover:bg-white/30 transition-all">
                       <MessageCircle className="w-6 h-6" />
                    </div>
                    <div>
                       <p className="text-[10px] font-black uppercase opacity-80">Suporte Via WhatsApp</p>
                       <p className="text-sm font-black uppercase">Falar com Atendimento</p>
                    </div>
                 </a>
              </div>
           </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
