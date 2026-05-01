"use client";

import React, { useState, useEffect } from 'react';
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { supabase } from "@/lib/supabase";
import { motion, AnimatePresence } from "framer-motion";
import { CountdownTimer } from "@/components/auction/CountdownTimer";
import { 
  Search, Clock, ChevronRight, Gavel, 
  Car, Bike, Truck, ShieldCheck, 
  Ship, Building2, Tractor, Timer, Tag, LayoutGrid, ChevronLeft,
  Headset
} from "lucide-react";

export default function HomePage() {
  const [lots, setLots] = useState<any[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  const banners = [
    { img: "/banners/banner1.jpg" },
    { img: "/banners/banner2.jpg" },
    { img: "/banners/banner3.jpg" },
    { img: "/banners/banner4.jpg" },
    { img: "/banners/banner5.jpg" }
  ];

  const categories = [
    { name: "Veículos", count: 78, icon: Car },
    { name: "Motocicletas", count: 32, icon: Bike },
    { name: "Caminhões", count: 36, icon: Truck },
    { name: "Embarcações", count: 20, icon: Ship },
    { name: "Imóveis", count: 22, icon: Building2 },
    { name: "Agrícolas", count: 16, icon: Tractor },
  ];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % banners.length);
    }, 5000);

    async function fetchData() {
      const { data: lotsData } = await supabase
        .from('lots')
        .select('*, auctions(title, end_date)')
        .order('created_at', { ascending: false });
      
      setLots(lotsData || []);
    }
    fetchData();
    return () => clearInterval(slideInterval);
  }, []);

  const SectionHeader = ({ title, subtitle }: { title: string, subtitle: string }) => (
    <div className="mb-10">
       <h2 className="text-4xl font-black text-gray-900 leading-tight tracking-tighter uppercase">{title}</h2>
       <p className="text-gray-400 text-2xl font-light -mt-2">{subtitle}</p>
    </div>
  );

  const AuctionCard = ({ lot, i }: { lot: any, i: number }) => (
    <div className="bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 flex flex-col group hover:shadow-2xl transition-all duration-500">
        <div className="relative aspect-[16/10] bg-gray-100 overflow-hidden">
            <img src={lot.main_image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="" />
            <div className="absolute top-5 right-5 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl text-[9px] font-black uppercase shadow-sm">36 Lotes</div>
        </div>
        <div className="p-8 space-y-6">
            <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest text-gray-400">
               <span className="bg-gray-100 px-3 py-1.5 rounded-lg">Recuperados de Financiamento</span>
               <span>Cód. {117 + i}</span>
            </div>
            <div className="grid grid-cols-2 gap-8 text-[9px] font-black uppercase border-t border-gray-50 pt-6">
                <div className="space-y-1">
                  <p className="text-gray-400">Abertura</p>
                  <p className="text-gray-800">30/04/26 - 09:00</p>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-gray-400">Fechamento</p>
                  <p className="text-gray-800">08/05/26 - 09:30</p>
                </div>
            </div>
            {/* Countdown Realtime */}
            <CountdownTimer endDate="2026-05-08T09:30:00" className="py-4 border-y border-gray-50" />
            <button className="w-full bg-[#00a859] text-white py-5 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-black transition-all">Aberto para Lances</button>
        </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col font-sans text-gray-800">
      <Navbar />

      {/* Banner Master */}
      <section className="w-full max-w-7xl mx-auto mt-4 px-4">
        <div className="relative w-full aspect-[1024/472] overflow-hidden rounded-[2rem] shadow-2xl group bg-gray-100">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src={banners[currentSlide]?.img}
                alt="Banner"
                className="w-full h-full object-cover"
                style={{ imageRendering: 'high-quality' }}
              />
            </motion.div>
          </AnimatePresence>

          {/* Dots + Arrows */}
          <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-3 z-20">
            <button
              onClick={() => setCurrentSlide(prev => (prev - 1 + banners.length) % banners.length)}
              className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/70 flex items-center justify-center transition-all text-white text-sm font-bold backdrop-blur-sm"
            >‹</button>
            {banners.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`rounded-full transition-all duration-300 shadow-sm ${i === currentSlide ? 'w-8 h-2.5 bg-[#d4a017]' : 'w-2.5 h-2.5 bg-white/70 hover:bg-white'}`}
              />
            ))}
            <button
              onClick={() => setCurrentSlide(prev => (prev + 1) % banners.length)}
              className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/70 flex items-center justify-center transition-all text-white text-sm font-bold backdrop-blur-sm"
            >›</button>
          </div>
        </div>
      </section>

      {/* Busca e Categorias */}
      <div className="container mx-auto px-4 max-w-7xl -mt-16 relative z-10">
         <div className="bg-white rounded-[3rem] shadow-2xl p-10 border border-gray-50 space-y-8">
            <div className="flex gap-4">
               <div className="flex-grow relative">
                  <input type="text" placeholder="Digite o modelo, marca, leilão ou lote" className="w-full bg-gray-50 border border-gray-100 py-5 px-14 rounded-2xl text-sm font-bold outline-none focus:border-[#00a859] transition-all" />
                  <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
               </div>
               <button className="bg-[#00a859] text-white px-12 py-5 rounded-2xl font-black uppercase text-sm tracking-widest hover:bg-black transition-all">Pesquisar</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
               {categories.map((cat, i) => (
                  <div key={i} className="flex flex-col items-center justify-center bg-gray-50/50 border border-gray-100 p-6 rounded-[2rem] hover:bg-white hover:shadow-xl transition-all cursor-pointer group">
                     <cat.icon className="w-6 h-6 text-gray-400 group-hover:text-[#00a859] mb-3" />
                     <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 group-hover:text-gray-900">{cat.name}</span>
                     <span className="text-xs font-black text-[#00a859] mt-1">{cat.count}</span>
                  </div>
               ))}
            </div>
         </div>
      </div>

      <main className="container mx-auto px-4 py-20 max-w-7xl space-y-32">
        
        {/* Status Indicators */}
        <div className="flex flex-wrap justify-center md:justify-start gap-12 border-b border-gray-100 pb-8">
           {[
             { name: "Venda Direta", color: "bg-[#00a859]" },
             { name: "Em Condicional", color: "bg-[#ffd300]" },
             { name: "Arrematados", color: "bg-[#e11d48]" }
           ].map((item, i) => (
              <div key={i} className="relative pb-4">
                 <span className="text-2xl font-medium text-gray-800 tracking-tight">{item.name}</span>
                 <div className={`absolute bottom-0 left-0 right-0 h-1.5 ${item.color} rounded-full`}></div>
              </div>
           ))}
        </div>

        {/* SEÇÃO 1: Leilões em destaque */}
        <section>
           <SectionHeader title="Leilões" subtitle="em destaque" />
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {lots.slice(0, 4).map((lot, i) => (
                 <AuctionCard key={lot.id} lot={lot} i={i} />
              ))}
           </div>
        </section>

        {/* SEÇÃO 2: Lotes em destaque */}
        <section>
           <SectionHeader title="Lotes" subtitle="em destaque" />
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {lots.slice(0, 4).map((lot) => (
                 <a href={`/lote/${lot.id}`} key={lot.id} className="bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 flex flex-col group hover:shadow-2xl transition-all duration-500">
                    <div className="relative aspect-[16/10] bg-gray-100 overflow-hidden">
                       <img src={lot.main_image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="" />
                    </div>
                    <div className="p-8 space-y-4 flex-grow">
                       <h3 className="text-sm font-black text-gray-800 uppercase italic truncate">{lot.title}</h3>
                       <div className="space-y-1 pt-4 border-t border-gray-50">
                          <p className="text-[9px] font-black text-gray-400 uppercase">Lance Atual</p>
                          <p className="text-2xl font-black text-[#00a859] italic">{formatCurrency(Number(lot.current_price))}</p>
                       </div>
                       <div className="flex justify-between items-center pt-4">
                          <span className="text-[9px] font-black text-gray-300 uppercase italic">Lote {lot.id.slice(0,4)}</span>
                          <button className="w-10 h-10 bg-gray-50 text-gray-400 rounded-xl flex items-center justify-center hover:bg-[#00a859] hover:text-white transition-all">
                             <ChevronRight className="w-5 h-5" />
                          </button>
                       </div>
                    </div>
                 </a>
              ))}
           </div>
        </section>

        {/* SEÇÃO 3: Compre antes do Leilão */}
        <section className="bg-[#004d26] rounded-[3.5rem] p-16 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-1/3 h-full bg-[#00a859]/10 skew-x-[-20deg] translate-x-20"></div>
           <div className="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-12">
              <div className="space-y-6 max-w-xl">
                 <h2 className="text-5xl font-black text-white leading-tight uppercase">Compre antes <br/> <span className="text-[#00ff84]">do Leilão</span></h2>
                 <p className="text-white/60 font-bold uppercase text-xs tracking-[0.3em]">Venda direta com preços de oportunidade exclusiva</p>
                 <button className="bg-[#ffcc00] text-black px-12 py-5 rounded-2xl font-black uppercase text-sm shadow-xl hover:scale-105 transition-all">Ver Oportunidades</button>
              </div>
              <div className="grid grid-cols-2 gap-6 w-full lg:w-auto">
                 {lots.slice(4, 6).map(lot => (
                    <div key={lot.id} className="bg-white/10 backdrop-blur-xl p-6 rounded-[2rem] border border-white/10 space-y-4">
                       <img src={lot.main_image} className="w-full h-32 object-cover rounded-xl" alt="" />
                       <p className="text-white text-[10px] font-black uppercase italic truncate">{lot.title}</p>
                       <p className="text-[#00ff84] text-xl font-black italic">{formatCurrency(Number(lot.current_price))}</p>
                    </div>
                 ))}
              </div>
           </div>
        </section>

        {/* SEÇÃO 4: Leilões Gerais */}
        <section>
           <SectionHeader title="Leilões" subtitle="gerais" />
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {lots.slice(0, 4).map((lot, i) => (
                 <AuctionCard key={lot.id} lot={lot} i={i + 4} />
              ))}
           </div>
        </section>

      </main>

      <button className="fixed bottom-10 right-10 w-20 h-20 bg-[#00a859] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all z-50 border-4 border-white">
         <Headset className="w-10 h-10" />
      </button>

      <Footer />
    </div>
  );
}
