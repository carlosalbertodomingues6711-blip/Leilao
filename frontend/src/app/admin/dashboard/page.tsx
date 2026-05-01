"use client";

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { 
  BarChart3, 
  Package, 
  Users, 
  Gavel, 
  Plus, 
  FileDown, 
  Trash2, 
  Edit, 
  Search,
  ExternalLink,
  Bot
} from "lucide-react";

export default function AdminDashboard() {
  const [lots, setLots] = useState<any[]>([]);
  const [stats, setStats] = useState({ totalLots: 0, totalBids: 0, activeUsers: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      // Buscar Lotes
      const { data: lotsData } = await supabase
        .from('lots')
        .select('*, _count_bids:bids(count)')
        .order('created_at', { ascending: false });

      // Buscar Stats (Simulado ou Real)
      const { count: bidsCount } = await supabase.from('bids').select('*', { count: 'exact', head: true });
      const { count: usersCount } = await supabase.from('profiles').select('*', { count: 'exact', head: true });

      if (lotsData) setLots(lotsData);
      setStats({
        totalLots: lotsData?.length || 0,
        totalBids: bidsCount || 0,
        activeUsers: usersCount || 0
      });
      setLoading(false);
    }
    fetchData();
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col">
      <Navbar />

      <main className="flex-grow container mx-auto px-4 py-12">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
           <div>
              <h1 className="text-3xl font-black text-primary uppercase tracking-tighter">Painel de Controle</h1>
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-1">Gestão centralizada de leilões e bots</p>
           </div>
           <div className="flex gap-4">
              <a href="/admin/lotes/importar" className="bg-white border border-gray-200 px-6 py-3 rounded-xl text-[10px] font-black uppercase flex items-center gap-2 hover:bg-gray-50 transition-all">
                 <FileDown className="w-4 h-4" />
                 Importar CSV
              </a>
              <a href="/admin/lotes/novo" className="bg-primary text-white px-8 py-3 rounded-xl text-[10px] font-black uppercase flex items-center gap-2 shadow-xl shadow-primary/20 hover:opacity-90 transition-all">
                 <Plus className="w-4 h-4 text-accent" />
                 Novo Lote
              </a>
           </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
           {[
             { label: 'Lotes Cadastrados', value: stats.totalLots, icon: Package, color: 'text-primary' },
             { label: 'Total de Lances', value: stats.totalBids, icon: Gavel, color: 'text-accent' },
             { label: 'Usuários Registrados', value: stats.activeUsers, icon: Users, color: 'text-blue-500' },
           ].map((item, i) => (
             <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150"></div>
                <item.icon className={`w-8 h-8 ${item.color} mb-4 relative z-10`} />
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest relative z-10">{item.label}</p>
                <p className="text-4xl font-black text-gray-800 relative z-10">{item.value}</p>
             </div>
           ))}
        </div>

        {/* Lista de Lotes */}
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
           <div className="p-8 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-sm font-black uppercase tracking-widest flex items-center gap-3">
                 <BarChart3 className="w-5 h-5 text-primary" />
                 Gerenciar Veículos
              </h2>
              <div className="relative">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                 <input type="text" placeholder="Buscar..." className="bg-gray-50 border border-gray-100 py-2 pl-10 pr-4 rounded-xl text-xs outline-none focus:border-primary/20" />
              </div>
           </div>

           <div className="overflow-x-auto">
              <table className="w-full text-left">
                 <thead className="bg-gray-50 text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                    <tr>
                       <th className="p-6">Lote</th>
                       <th className="p-6">Veículo</th>
                       <th className="p-6">Preço Atual</th>
                       <th className="p-6">Lances</th>
                       <th className="p-6">Robô</th>
                       <th className="p-6 text-right">Ações</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-100">
                    {lots.map((lot) => (
                      <tr key={lot.id} className="hover:bg-gray-50/50 transition-colors group">
                         <td className="p-6">
                            <span className="bg-gray-100 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest">
                               {lot.id.slice(0,4)}
                            </span>
                         </td>
                         <td className="p-6">
                            <div className="flex items-center gap-4">
                               <img src={lot.main_image} className="w-12 h-12 rounded-xl object-cover shadow-sm" alt="" />
                               <div>
                                  <p className="text-xs font-black text-gray-800 uppercase">{lot.title}</p>
                                  <p className="text-[9px] font-bold text-muted-foreground uppercase">{lot.brand} • {lot.year}</p>
                               </div>
                            </div>
                         </td>
                         <td className="p-6">
                            <p className="text-xs font-black text-primary">{formatCurrency(Number(lot.current_price))}</p>
                         </td>
                         <td className="p-6 text-center">
                            <span className="text-xs font-black">{lot._count_bids?.[0]?.count || 0}</span>
                         </td>
                         <td className="p-6">
                            {lot.bot_enabled ? (
                               <div className="flex items-center gap-2 text-accent">
                                  <Bot className="w-4 h-4" />
                                  <span className="text-[9px] font-black uppercase">Ativo</span>
                               </div>
                            ) : (
                               <span className="text-[9px] font-black uppercase text-gray-300">Desligado</span>
                            )}
                         </td>
                         <td className="p-6 text-right">
                            <div className="flex justify-end gap-2">
                               <a href={`/lote/${lot.id}`} target="_blank" className="p-2 text-gray-400 hover:text-primary transition-colors">
                                  <ExternalLink className="w-4 h-4" />
                               </a>
                               <button className="p-2 text-gray-400 hover:text-primary transition-colors">
                                  <Edit className="w-4 h-4" />
                               </button>
                               <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                                  <Trash2 className="w-4 h-4" />
                               </button>
                            </div>
                         </td>
                      </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
