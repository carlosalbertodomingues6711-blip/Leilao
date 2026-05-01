"use client";

import React, { useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function NovoLeilaoPage() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    start_date: '',
    end_date: '',
    image_url: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const { error } = await supabase.from('auctions').insert([
      {
        title: formData.title,
        description: formData.description,
        start_date: new Date(formData.start_date).toISOString(),
        end_date: new Date(formData.end_date).toISOString(),
        image_url: formData.image_url,
        status: 'scheduled'
      }
    ]);

    setLoading(false);
    if (error) {
      alert('Erro ao criar leilão: ' + error.message);
    } else {
      alert('Leilão criado com sucesso!');
      window.location.href = '/admin/dashboard';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
        <h1 className="text-2xl font-black text-primary uppercase mb-8">Programar Novo Leilão</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Título do Leilão</label>
            <input 
              type="text" 
              required
              placeholder="Ex: Leilão de Veículos Utilitários #04"
              className="input-field"
              onChange={(e) => setFormData({...formData, title: e.target.value})}
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Descrição</label>
            <textarea 
              rows={3}
              placeholder="Detalhes sobre o evento..."
              className="input-field"
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Data de Início</label>
              <input 
                type="datetime-local" 
                required
                className="input-field"
                onChange={(e) => setFormData({...formData, start_date: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Data de Término</label>
              <input 
                type="datetime-local" 
                required
                className="input-field"
                onChange={(e) => setFormData({...formData, end_date: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">URL da Imagem de Capa</label>
            <input 
              type="text" 
              placeholder="https://..."
              className="input-field"
              onChange={(e) => setFormData({...formData, image_url: e.target.value})}
            />
          </div>

          <div className="pt-4 flex gap-4">
             <button 
                type="button" 
                onClick={() => window.history.back()}
                className="flex-1 bg-gray-100 text-gray-500 py-4 rounded-xl font-bold uppercase text-xs"
             >
                Cancelar
             </button>
             <button 
                type="submit" 
                disabled={loading}
                className="flex-3 btn-primary py-4 px-8 uppercase"
             >
                {loading ? 'Salvando...' : 'Criar Leilão'}
             </button>
          </div>
        </form>
      </div>
    </div>
  );
}
