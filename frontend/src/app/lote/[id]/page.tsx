"use client";

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useAuction } from "@/hooks/useAuction";
import { motion } from "framer-motion";
import { CountdownTimer } from "@/components/auction/CountdownTimer";
import { 
  Gavel, Clock, MapPin, Calendar, 
  ShieldCheck, Info, ChevronRight, 
  ArrowRight, Share2, Heart, Plus, Minus, User, 
  Eye, Lock, ChevronLeft
} from "lucide-react";

export default function LotePage() {
  const { id } = useParams();
  const { lot, bids, placeBid } = useAuction(id as string);
  const [bidAmount, setBidAmount] = useState(0);
  const [currentTime, setCurrentTime] = useState<string | null>(null);

  useEffect(() => {
    if (lot) {
      setBidAmount(Number(lot.current_price) + Number(lot.increment_value || 500));
    }
    setCurrentTime(new Date().toLocaleTimeString('pt-BR'));
  }, [lot]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  const quickBidIncrements = [1000, 2000, 3000, 5000];

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col font-nunito text-gray-800">
      <Navbar />

      <main className="flex-grow container mx-auto px-4 py-4 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
           <div className="space-y-1">
              <button className="flex items-center gap-1 text-[9px] font-black text-gray-400 uppercase tracking-widest hover:text-[#00a859] font-roboto">
                 <ChevronLeft className="w-3 h-3" /> Voltar
              </button>
              <h1 className="text-xl md:text-2xl font-black text-gray-900 uppercase italic tracking-tighter leading-tight font-nunito">
                 {lot?.title || '...'}
              </h1>
              <div className="flex flex-wrap gap-1.5">
                 <span className="bg-gray-100 text-gray-500 px-2.5 py-1 rounded text-[8px] font-black uppercase font-roboto">Recuperados de Financiamento</span>
                 <span className="bg-gray-100 text-gray-400 px-2.5 py-1 rounded text-[8px] font-black uppercase flex items-center gap-1 font-roboto"><Gavel className="w-3 h-3"/> {bids.length} Lances</span>
                 <span className="bg-gray-100 text-gray-400 px-2.5 py-1 rounded text-[8px] font-black uppercase flex items-center gap-1 font-roboto"><Eye className="w-3 h-3"/> 100 Visualizações</span>
              </div>
           </div>
           <div className="text-right hidden md:block">
              <p className="text-[9px] font-black text-gray-400 uppercase font-roboto tracking-widest">Botucatu, SP</p>
              <button className="bg-[#00a859] text-white px-5 py-2 rounded-lg text-[9px] font-black uppercase mt-2 font-roboto tracking-widest">Edital</button>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-xl overflow-hidden border border-gray-100 p-2 shadow-sm min-h-[300px] flex flex-col justify-center">
               {lot?.main_image ? (
                  <div className="relative aspect-video bg-gray-50 rounded-lg overflow-hidden">
                    <img src={lot.main_image} className="w-full h-full object-cover" alt="" />
                  </div>
               ) : (
                  <div className="aspect-video bg-gray-50 rounded-lg flex items-center justify-center">
                     <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Carregando imagem...</span>
                  </div>
               )}
               {lot?.main_image && (
                 <div className="grid grid-cols-4 gap-2 mt-2">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="aspect-video bg-gray-100 rounded-lg overflow-hidden border border-transparent hover:border-[#00a859] cursor-pointer transition-all">
                        <img src={lot.main_image} className="w-full h-full object-cover opacity-60" alt="" />
                      </div>
                    ))}
                 </div>
               )}
            </div>

            <div className="bg-white rounded-xl p-6 md:p-8 border border-gray-100 shadow-sm space-y-8">
               <div className="flex justify-between items-center border-b border-gray-50 pb-5">
                  <h2 className="text-lg font-black text-gray-900 uppercase italic font-nunito">Descrição</h2>
                  <span className="bg-[#00a859] text-white px-3 py-1 rounded text-[8px] font-black uppercase tracking-widest font-roboto">Online e Presencial</span>
               </div>
               
               <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 font-roboto">
                  {[
                    { label: 'Marca', val: lot?.brand },
                    { label: 'Modelo', val: lot?.model },
                    { label: 'Versão', val: lot?.model + ' 2.7 SR' },
                    { label: 'Categoria', val: lot?.vehicle_type || 'SUV' },
                    { label: 'Ano Modelo', val: lot?.year },
                    { label: 'Combustível', val: lot?.fuel || 'Flex' },
                    { label: 'Câmbio', val: lot?.gearbox || 'Automático' },
                    { label: 'KM', val: lot?.km },
                  ].map((item, i) => (
                    <div key={i} className="space-y-0.5">
                       <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest leading-none">{item.label}</p>
                       <p className="text-[10px] font-black text-gray-800 uppercase italic truncate">{item.val || '...'}</p>
                    </div>
                  ))}
               </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-xl sticky top-20">
               <div className="bg-gray-50 p-3 border-b border-gray-100 flex justify-between items-center text-[9px] font-black text-gray-400 uppercase tracking-widest font-roboto">
                  <ChevronLeft className="w-3 h-3 cursor-pointer" />
                  <span>06 - {lot?.title?.slice(0, 20)}...</span>
                  <ChevronRight className="w-3 h-3 cursor-pointer" />
               </div>

               <div className="bg-black text-white py-2.5 text-center text-[9px] font-black uppercase tracking-[0.2em] italic font-roboto">
                  Aberto para Lances
               </div>

               <div className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-y-4 text-[9px] font-black uppercase tracking-widest font-roboto">
                     <div><p className="text-gray-400 mb-0.5">Lance Inicial</p><p className="text-gray-900 font-cuprum text-xs">R$ 20.100,00</p></div>
                     <div className="text-right"><p className="text-gray-400 mb-0.5">Lote</p><p className="text-gray-900">171 / 6</p></div>
                  </div>

                  <div className="space-y-1.5 border-y border-gray-50 py-5">
                     {quickBidIncrements.map((inc, i) => (
                        <div key={i} className="flex items-center justify-between group">
                           <button 
                             onClick={() => placeBid(Number(lot.current_price) + inc)}
                             className="w-8 h-8 bg-[#00a859]/10 rounded-lg flex items-center justify-center text-[#00a859] hover:bg-[#00a859] hover:text-white transition-all"
                           >
                              <Plus className="w-4 h-4" />
                           </button>
                           <span className="text-xs font-black text-gray-400 group-hover:text-gray-900 transition-colors uppercase italic tracking-tighter font-cuprum">
                              {formatCurrency(Number(lot?.current_price) + inc)}
                           </span>
                        </div>
                     ))}
                  </div>

                  <div className="space-y-3">
                     <div className="flex gap-2">
                        <input 
                           type="text" 
                           placeholder="Outros valores:" 
                           className="flex-grow bg-gray-50 border border-gray-100 rounded-lg px-4 text-[10px] font-black italic outline-none focus:border-[#00a859] font-roboto"
                           value={bidAmount}
                           onChange={(e) => setBidAmount(Number(e.target.value))}
                        />
                        <button 
                          onClick={() => placeBid(bidAmount)}
                          className="bg-black text-white px-6 py-3 rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-[#00a859] transition-all font-roboto"
                        >
                           Dar Lance
                        </button>
                     </div>
                     <button className="w-full bg-[#00a859] text-white py-3.5 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-lg shadow-green-100 hover:scale-[1.01] transition-all font-roboto">
                        Habilitar-se para leilão
                     </button>
                  </div>

                  {/* Countdown Realtime na Página do Lote */}
                  <CountdownTimer endDate="2026-05-08T09:30:00" />

                  <div className="bg-gray-50 rounded-xl p-4 text-center border border-gray-100">
                     <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-0.5 font-roboto">Lance Atual</p>
                     <p className="text-2xl font-black text-[#00a859] italic tracking-tighter font-cuprum">
                        {lot ? formatCurrency(Number(lot.current_price)) : '...'}
                     </p>
                     <p className="text-[8px] font-bold text-gray-300 uppercase tracking-widest mt-1 italic font-roboto">
                        {currentTime || '--:--:--'} | Usuário: {bids[0]?.display_name || 'Kendy'}
                     </p>
                  </div>
               </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
