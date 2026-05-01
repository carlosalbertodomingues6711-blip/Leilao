"use client";

import React from 'react';
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Calendar, Clock, MapPin, ChevronRight, Gavel } from "lucide-react";

export default function ProgramacaoPage() {
  const auctions = [
    {
      date: "15 MAI",
      time: "10:00",
      title: "LEILÃO DE RETOMADOS - BANCO ITAÚ",
      city: "São Paulo, SP",
      lots: 45
    },
    {
      date: "18 MAI",
      time: "14:00",
      title: "FROTAS E SINISTROS - BRADESCO",
      city: "Curitiba, PR",
      lots: 32
    },
    {
      date: "22 MAI",
      time: "10:00",
      title: "VEÍCULOS DE LUXO E PREMIUM",
      city: "São Bernardo do Campo, SP",
      lots: 18
    },
    {
      date: "25 MAI",
      time: "11:00",
      title: "UTILITÁRIOS E CAMINHÕES",
      city: "Belo Horizonte, MG",
      lots: 24
    }
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />

      <main className="flex-grow py-24 container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
           <div>
              <h1 className="text-4xl md:text-6xl font-black text-primary uppercase tracking-tighter">Programação</h1>
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] mt-4">Fique por dentro dos próximos eventos</p>
           </div>
           <div className="bg-accent text-white px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-accent/20">
              Maio 2024
           </div>
        </div>

        <div className="space-y-8">
           {auctions.map((auction, i) => (
              <div key={i} className="bg-gray-50 p-8 md:p-12 rounded-[3rem] border border-gray-100 flex flex-col md:flex-row items-center gap-10 hover:shadow-2xl transition-all group">
                 {/* Data Box */}
                 <div className="w-32 h-32 bg-white rounded-[2.5rem] flex flex-col items-center justify-center shadow-sm shrink-0 group-hover:bg-primary group-hover:text-white transition-all">
                    <span className="text-2xl font-black leading-none">{auction.date.split(' ')[0]}</span>
                    <span className="text-[10px] font-black uppercase mt-1 opacity-60">{auction.date.split(' ')[1]}</span>
                 </div>

                 {/* Content */}
                 <div className="flex-grow text-center md:text-left space-y-4">
                    <div className="flex flex-wrap justify-center md:justify-start gap-4 text-[9px] font-black uppercase tracking-widest text-muted-foreground">
                       <span className="flex items-center gap-2">
                          <Clock className="w-3 h-3 text-accent" />
                          {auction.time}
                       </span>
                       <span className="flex items-center gap-2">
                          <MapPin className="w-3 h-3 text-accent" />
                          {auction.city}
                       </span>
                       <span className="flex items-center gap-2">
                          <Gavel className="w-3 h-3 text-accent" />
                          {auction.lots} Lotes
                       </span>
                    </div>
                    <h3 className="text-2xl font-black text-gray-800 uppercase tracking-tighter">{auction.title}</h3>
                 </div>

                 {/* Action */}
                 <a href="/" className="bg-white border border-gray-200 px-10 py-5 rounded-2xl text-[10px] font-black uppercase hover:bg-primary hover:text-white hover:border-primary transition-all flex items-center gap-3">
                    Ver Edital
                    <ChevronRight className="w-4 h-4" />
                 </a>
              </div>
           ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
