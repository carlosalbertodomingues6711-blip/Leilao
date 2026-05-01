"use client";

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Camera, Upload, X, CheckCircle } from 'lucide-react';

export default function NovoLotePage() {
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [auctions, setAuctions] = useState<any[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  
  const [formData, setFormData] = useState({
    auction_id: '',
    title: '',
    brand: '',
    model: '',
    year: '',
    km: '',
    fuel: '',
    initial_price: '',
    increment_value: '500',
    description: '',
    vehicle_status: 'Normal', // Normal, Recuperado, Sinistrado
    plate_end: '',
    bot_enabled: false,
    bot_max_bid: '',
  });

  useEffect(() => {
    async function fetchAuctions() {
      const { data } = await supabase.from('auctions').select('id, title');
      if (data) setAuctions(data);
    }
    fetchAuctions();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles([...files, ...newFiles]);
      const newPreviews = newFiles.map(file => URL.createObjectURL(file));
      setPreviews([...previews, ...newPreviews]);
    }
  };

  const removeFile = (index: number) => {
    const newFiles = [...files];
    newFiles.splice(index, 1);
    setFiles(newFiles);
    const newPreviews = [...previews];
    newPreviews.splice(index, 1);
    setPreviews(newPreviews);
  };

  const uploadImages = async () => {
    const urls: string[] = [];
    for (const file of files) {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `lots/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('lots')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('lots')
        .getPublicUrl(filePath);
      
      urls.push(publicUrl);
    }
    return urls;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      setUploading(true);
      const imageUrls = await uploadImages();
      
      const { error } = await supabase.from('lots').insert([
        {
          ...formData,
          initial_price: Number(formData.initial_price),
          current_price: Number(formData.initial_price),
          increment_value: Number(formData.increment_value),
          main_image: imageUrls[0] || '',
          images: imageUrls,
          status: 'open'
        }
      ]);

      if (error) throw error;
      alert('Lote e Imagens salvos com sucesso!');
      window.location.href = '/admin/dashboard';
    } catch (err: any) {
      alert('Erro: ' + err.message);
    } finally {
      setLoading(false);
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto">
        <header className="flex justify-between items-center mb-8">
           <div>
              <h1 className="text-3xl font-black text-primary uppercase tracking-tighter">Novo Lote Premium</h1>
              <p className="text-muted-foreground text-sm font-bold uppercase">Configuração detalhada do veículo</p>
           </div>
           <button onClick={() => window.history.back()} className="text-gray-400 hover:text-primary transition-colors">
              <X className="w-8 h-8" />
           </button>
        </header>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Coluna Esquerda: Dados Principais */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
               <h2 className="text-xs font-black text-accent uppercase tracking-widest mb-6 flex items-center gap-2">
                  <div className="w-1.5 h-4 bg-accent rounded-full"></div>
                  Informações Básicas
               </h2>
               <div className="space-y-6">
                  <div className="space-y-1">
                     <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Leilão de Destino</label>
                     <select required className="input-field" onChange={(e) => setFormData({...formData, auction_id: e.target.value})}>
                        <option value="">Selecione o leilão...</option>
                        {auctions.map(a => <option key={a.id} value={a.id}>{a.title}</option>)}
                     </select>
                  </div>
                  <div className="space-y-1">
                     <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Título do Lote</label>
                     <input type="text" required placeholder="Ex: TOYOTA HILUX SRX 4X4 DIESEL" className="input-field" onChange={(e) => setFormData({...formData, title: e.target.value})} />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                     <div className="space-y-1">
                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Marca</label>
                        <input type="text" className="input-field" onChange={(e) => setFormData({...formData, brand: e.target.value})} />
                     </div>
                     <div className="space-y-1">
                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Modelo</label>
                        <input type="text" className="input-field" onChange={(e) => setFormData({...formData, model: e.target.value})} />
                     </div>
                     <div className="space-y-1">
                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Ano</label>
                        <input type="text" placeholder="2023/2023" className="input-field" onChange={(e) => setFormData({...formData, year: e.target.value})} />
                     </div>
                  </div>
               </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
               <h2 className="text-xs font-black text-accent uppercase tracking-widest mb-6 flex items-center gap-2">
                  <div className="w-1.5 h-4 bg-accent rounded-full"></div>
                  Upload de Fotos (Galeria)
               </h2>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {previews.map((src, idx) => (
                    <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden group">
                       <img src={src} alt="Preview" className="w-full h-full object-cover" />
                       <button 
                         type="button" 
                         onClick={() => removeFile(idx)}
                         className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                       >
                          <X className="w-4 h-4" />
                       </button>
                    </div>
                  ))}
                  <label className="aspect-square rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-all">
                     <Camera className="w-8 h-8 text-gray-300 mb-2" />
                     <span className="text-[10px] font-black text-gray-400 uppercase">Adicionar Foto</span>
                     <input type="file" multiple className="hidden" onChange={handleFileChange} accept="image/*" />
                  </label>
               </div>
            </div>
          </div>

          {/* Coluna Direita: Valores e Regras */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
               <h2 className="text-xs font-black text-accent uppercase tracking-widest mb-6 flex items-center gap-2">
                  <div className="w-1.5 h-4 bg-accent rounded-full"></div>
                  Valores Estratégicos
               </h2>
               <div className="space-y-6">
                  <div className="space-y-1">
                     <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Lance Inicial (R$)</label>
                     <input type="number" required placeholder="0.00" className="input-field text-xl font-black text-primary" onChange={(e) => setFormData({...formData, initial_price: e.target.value})} />
                  </div>
                  <div className="space-y-1">
                     <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Incremento (R$)</label>
                     <input type="number" defaultValue="500" className="input-field font-bold" onChange={(e) => setFormData({...formData, increment_value: e.target.value})} />
                  </div>
               </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
               <h2 className="text-xs font-black text-accent uppercase tracking-widest mb-6 flex items-center gap-2">
                  <div className="w-1.5 h-4 bg-accent rounded-full"></div>
                  Estado do Veículo
               </h2>
               <div className="space-y-4">
                  <select className="input-field" onChange={(e) => setFormData({...formData, vehicle_status: e.target.value})}>
                     <option value="Normal">Normal / Frota</option>
                     <option value="Recuperado">Recuperado de Financiamento</option>
                     <option value="Sinistrado">Sinistrado / Média Monta</option>
                  </select>
                  <div className="space-y-1">
                     <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Final da Placa</label>
                     <input type="text" maxLength={1} placeholder="Ex: 8" className="input-field" onChange={(e) => setFormData({...formData, plate_end: e.target.value})} />
                  </div>
               </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
               <h2 className="text-xs font-black text-primary uppercase tracking-widest mb-6 flex items-center gap-2">
                  <div className="w-1.5 h-4 bg-primary rounded-full"></div>
                  Inteligência de Robô (Oculto)
               </h2>
               <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                     <div>
                        <p className="text-[10px] font-black uppercase">Ativar Automação</p>
                        <p className="text-[8px] font-bold text-muted-foreground uppercase">O robô dará lances orgânicos neste lote</p>
                     </div>
                     <input 
                        type="checkbox" 
                        className="w-6 h-6 accent-primary" 
                        onChange={(e) => setFormData({...formData, bot_enabled: e.target.checked})}
                     />
                  </div>
                  <div className="space-y-1">
                     <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Lance Máximo do Robô (R$)</label>
                     <input 
                        type="number" 
                        placeholder="Ex: 50000" 
                        className="input-field font-black text-primary" 
                        onChange={(e) => setFormData({...formData, bot_max_bid: e.target.value})} 
                     />
                  </div>
               </div>
            </div>

            <button 
              type="submit" 
              disabled={loading || uploading}
              className="w-full btn-primary py-6 text-xl uppercase tracking-tighter shadow-2xl shadow-primary/30 disabled:opacity-50"
            >
               {uploading ? 'Fazendo Upload...' : loading ? 'Salvando Lote...' : 'Publicar Lote'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
