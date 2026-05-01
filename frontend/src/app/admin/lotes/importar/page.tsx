"use client";

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import Papa from 'papaparse';
import { FileSpreadsheet, Download, Upload, CheckCircle, AlertTriangle } from 'lucide-react';

export default function ImportarLotesPage() {
  const [loading, setLoading] = useState(false);
  const [auctions, setAuctions] = useState<any[]>([]);
  const [selectedAuction, setSelectedAuction] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchAuctions() {
      const { data } = await supabase.from('auctions').select('id, title');
      if (data) setAuctions(data);
    }
    fetchAuctions();
  }, []);

  const downloadTemplate = () => {
    const csvContent = "title,brand,model,year,km,fuel,initial_price,increment_value,vehicle_status,plate_end\n" +
                       "Ex: TOYOTA HILUX,Toyota,Hilux,2022,15000,Diesel,120000,500,Normal,8";
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "template_leilao.csv");
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedAuction) {
      setError('Selecione um leilão antes de subir o arquivo.');
      return;
    }

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        setResults(results.data);
        setError('');
      }
    });
  };

  const processImport = async () => {
    setLoading(true);
    try {
      const formattedData = results.map(row => ({
        ...row,
        auction_id: selectedAuction,
        initial_price: Number(row.initial_price),
        current_price: Number(row.initial_price),
        increment_value: Number(row.increment_value || 500),
        status: 'open'
      }));

      const { error } = await supabase.from('lots').insert(formattedData);
      if (error) throw error;

      alert('Importação concluída com sucesso!');
      window.location.href = '/admin/dashboard';
    } catch (err: any) {
      setError('Erro na importação: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="text-center space-y-2">
           <h1 className="text-3xl font-black text-primary uppercase tracking-tighter">Importação em Massa</h1>
           <p className="text-muted-foreground font-bold uppercase text-xs">Suba centenas de lotes de uma vez via CSV</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {/* Passo 1: Configuração */}
           <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
              <h2 className="text-sm font-black text-primary uppercase tracking-widest flex items-center gap-2">
                 <div className="w-6 h-6 bg-primary/10 text-primary rounded-full flex items-center justify-center text-[10px]">1</div>
                 Configuração
              </h2>
              <div className="space-y-4">
                 <div className="space-y-1">
                    <label className="text-[10px] font-black text-muted-foreground uppercase">Leilão de Destino</label>
                    <select className="input-field" onChange={(e) => setSelectedAuction(e.target.value)}>
                       <option value="">Selecione...</option>
                       {auctions.map(a => <option key={a.id} value={a.id}>{a.title}</option>)}
                    </select>
                 </div>
                 <button onClick={downloadTemplate} className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-gray-200 rounded-xl text-xs font-bold text-gray-500 hover:border-primary hover:text-primary transition-all">
                    <Download className="w-4 h-4" />
                    Baixar Template CSV
                 </button>
              </div>
           </div>

           {/* Passo 2: Upload */}
           <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
              <h2 className="text-sm font-black text-primary uppercase tracking-widest flex items-center gap-2">
                 <div className="w-6 h-6 bg-primary/10 text-primary rounded-full flex items-center justify-center text-[10px]">2</div>
                 Upload de Arquivo
              </h2>
              <label className={`w-full h-32 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all ${results.length > 0 ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-primary'}`}>
                 <Upload className={`w-8 h-8 mb-2 ${results.length > 0 ? 'text-green-500' : 'text-gray-300'}`} />
                 <span className="text-[10px] font-black uppercase text-gray-400">
                    {results.length > 0 ? `${results.length} Lotes identificados` : 'Selecionar Arquivo CSV'}
                 </span>
                 <input type="file" accept=".csv" className="hidden" onChange={handleFileUpload} />
              </label>
              {error && <p className="text-red-500 text-[10px] font-bold uppercase text-center">{error}</p>}
           </div>
        </div>

        {results.length > 0 && (
           <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-sm font-black text-primary uppercase tracking-widest mb-6">Prévia da Importação</h2>
              <div className="overflow-x-auto max-h-64 mb-8">
                 <table className="w-full text-left text-xs">
                    <thead className="bg-gray-50 font-black uppercase text-muted-foreground">
                       <tr>
                          <th className="p-3">Título</th>
                          <th className="p-3">Marca</th>
                          <th className="p-3">Modelo</th>
                          <th className="p-3">Preço Inicial</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                       {results.slice(0, 5).map((row, i) => (
                         <tr key={i}>
                            <td className="p-3 font-bold">{row.title}</td>
                            <td className="p-3">{row.brand}</td>
                            <td className="p-3">{row.model}</td>
                            <td className="p-3">R$ {row.initial_price}</td>
                         </tr>
                       ))}
                       {results.length > 5 && <tr><td colSpan={4} className="p-3 text-center text-muted-foreground">... e mais {results.length - 5} itens</td></tr>}
                    </tbody>
                 </table>
              </div>
              <button 
                onClick={processImport}
                disabled={loading}
                className="w-full btn-primary py-4 text-sm uppercase tracking-tighter shadow-xl shadow-primary/20"
              >
                 {loading ? 'Processando...' : `Confirmar Importação de ${results.length} Lotes`}
              </button>
           </div>
        )}
      </div>
    </div>
  );
}
