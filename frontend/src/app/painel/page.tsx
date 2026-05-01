"use client";

import React, { useEffect, useState } from 'react';
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { supabase } from "@/lib/supabase";
import { 
  User, Gavel, CheckCircle2, AlertCircle, 
  ChevronRight, LogOut, LayoutDashboard, 
  Settings, CreditCard, ShoppingBag, History as HistoryIcon
} from "lucide-react";
import { motion } from "framer-motion";

export default function UserDashboard() {
  const [profile, setProfile] = useState<any>(null);
  const [userBids, setUserBids] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        window.location.href = '/login';
        return;
      }

      // Buscar Perfil
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
      
      // Buscar Lances do Usuário com info do lote
      const { data: bidsData } = await supabase
        .from('bids')
        .select('*, lots(*)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      setProfile(profileData);
      setUserBids(bidsData || []);
      setLoading(false);
    }
    fetchData();
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center font-black text-primary uppercase animate-pulse">Carregando seu Painel...</div>;

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col">
      <Navbar />

      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* SIDEBAR DO USUÁRIO */}
          <aside className="lg:col-span-3 space-y-6">
             <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
                <div className="flex flex-col items-center text-center space-y-4 mb-8">
                   <div className="w-20 h-20 bg-primary text-white rounded-full flex items-center justify-center text-3xl font-black shadow-xl shadow-primary/20">
                      {profile?.full_name?.charAt(0)}
                   </div>
                   <div>
                      <h2 className="text-sm font-black text-gray-800 uppercase tracking-tight">{profile?.full_name}</h2>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase">Cliente Verificado</p>
                   </div>
                </div>

                <nav className="space-y-2">
                   {[
                     { label: 'Meus Lances', icon: Gavel, active: true },
                     { label: 'Arrematados', icon: ShoppingBag, active: false },
                     { label: 'Dados da Conta', icon: User, active: false },
                     { label: 'Limite de Crédito', icon: CreditCard, active: false },
                     { label: 'Configurações', icon: Settings, active: false },
                   ].map((item, i) => (
                      <button key={i} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${item.active ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-400 hover:bg-gray-50 hover:text-primary'}`}>
                         <item.icon className="w-4 h-4" />
                         {item.label}
                      </button>
                   ))}
                </nav>

                <button 
                  onClick={() => supabase.auth.signOut().then(() => window.location.href = '/')}
                  className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest text-red-500 hover:bg-red-50 mt-8 transition-all"
                >
                   <LogOut className="w-4 h-4" />
                   Sair da Conta
                </button>
             </div>

             <div className="bg-[#004d26] p-8 rounded-[2.5rem] text-white shadow-xl">
                <p className="text-[10px] font-black uppercase opacity-60 mb-2">Limite Disponível</p>
                <p className="text-2xl font-black tracking-tighter mb-4">{formatCurrency(profile?.bid_limit || 100000)}</p>
                <button className="w-full bg-accent text-white py-3 rounded-xl text-[9px] font-black uppercase tracking-widest hover:opacity-90 transition-all">Aumentar Limite</button>
             </div>
          </aside>

          {/* CONTEÚDO PRINCIPAL */}
          <div className="lg:col-span-9 space-y-10">
             
             {/* Stats Cards */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: 'Lances Ativos', value: userBids.length, icon: Gavel, color: 'text-primary' },
                  { label: 'Ganhando Agora', value: 0, icon: CheckCircle2, color: 'text-green-500' },
                  { label: 'Superados', value: userBids.length, icon: AlertCircle, color: 'text-red-500' },
                ].map((stat, i) => (
                   <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex items-center gap-6">
                      <div className={`w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center ${stat.color}`}>
                         <stat.icon className="w-7 h-7" />
                      </div>
                      <div>
                         <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                         <p className="text-3xl font-black text-gray-800 tracking-tighter">{stat.value}</p>
                      </div>
                   </div>
                ))}
             </div>

             {/* Tabela de Lances Ativos */}
             <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-8 border-b border-gray-100 flex justify-between items-center">
                   <h2 className="text-xs font-black uppercase tracking-widest flex items-center gap-3 text-primary">
                      <HistoryIcon className="w-5 h-5" />
                      Meus Lances Recentes
                   </h2>
                   <button className="text-[10px] font-black text-primary uppercase border-b-2 border-primary">Ver Tudo</button>
                </div>

                <div className="overflow-x-auto">
                   <table className="w-full text-left">
                      <thead className="bg-gray-50 text-[9px] font-black text-muted-foreground uppercase tracking-widest">
                         <tr>
                            <th className="p-8">Lote / Veículo</th>
                            <th className="p-8">Seu Lance</th>
                            <th className="p-8">Status Atual</th>
                            <th className="p-8 text-right">Ação</th>
                         </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                         {userBids.length === 0 ? (
                            <tr>
                               <td colSpan={4} className="p-20 text-center text-gray-300 font-black uppercase text-xs">Você ainda não deu nenhum lance.</td>
                            </tr>
                         ) : (
                            userBids.map((bid, i) => (
                               <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                                  <td className="p-8">
                                     <div className="flex items-center gap-4">
                                        <img src={bid.lots?.main_image} className="w-16 h-16 rounded-2xl object-cover shadow-sm" alt="" />
                                        <div>
                                           <p className="text-xs font-black text-gray-800 uppercase">{bid.lots?.title}</p>
                                           <p className="text-[9px] font-bold text-muted-foreground uppercase">Lote {bid.lot_id.slice(0,4).toUpperCase()}</p>
                                        </div>
                                     </div>
                                  </td>
                                  <td className="p-8">
                                     <p className="text-sm font-black text-primary">{formatCurrency(Number(bid.amount))}</p>
                                     <p className="text-[9px] text-gray-400 font-bold">{new Date(bid.created_at).toLocaleDateString()}</p>
                                  </td>
                                  <td className="p-8">
                                     {/* Lógica de status (simulada para o exemplo) */}
                                     {bid.amount >= bid.lots?.current_price ? (
                                        <span className="bg-green-500 text-white px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest">Vencendo</span>
                                     ) : (
                                        <span className="bg-red-500 text-white px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest">Superado</span>
                                     )}
                                  </td>
                                  <td className="p-8 text-right">
                                     <a href={`/lote/${bid.lot_id}`} className="inline-flex items-center gap-2 bg-gray-50 text-primary px-5 py-2.5 rounded-xl text-[9px] font-black uppercase hover:bg-primary hover:text-white transition-all shadow-sm">
                                        Abrir Lote
                                        <ChevronRight className="w-4 h-4" />
                                     </a>
                                  </td>
                               </tr>
                            ))
                         )}
                      </tbody>
                   </table>
                </div>
             </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
