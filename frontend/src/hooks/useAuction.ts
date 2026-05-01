"use client";

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export function useAuction(lotId: string) {
  const [lot, setLot] = useState<any>(null);
  const [bids, setBids] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchLotData = async () => {
    // 1. Buscar dados do lote
    const { data: lotData } = await supabase
      .from('lots')
      .select('*, auctions(end_date)')
      .eq('id', lotId)
      .single();
    
    // 2. Buscar lances com tentativa de JOIN com perfis
    // Se a coluna user_display_name falhar, pegamos do profile via user_id
    const { data: bidsData } = await supabase
      .from('bids')
      .select('*, profiles(full_name)')
      .eq('lot_id', lotId)
      .order('created_at', { ascending: false });

    // Normalizar os nomes (prioridade: user_display_name > profiles.full_name > "Anônimo")
    const normalizedBids = (bidsData || []).map(bid => ({
      ...bid,
      display_name: bid.user_display_name || bid.profiles?.full_name || "Investidor Anônimo"
    }));

    if (lotData) setLot({ ...lotData, end_date: lotData.auctions?.end_date });
    setBids(normalizedBids);
    setLoading(false);
  };

  useEffect(() => {
    if (!lotId) return;

    fetchLotData();

    const channel = supabase
      .channel(`lot-${lotId}`)
      .on('postgres_changes', { 
        event: '*', 
        schema: 'public', 
        table: 'lots', 
        filter: `id=eq.${lotId}` 
      }, (payload) => {
        setLot((prev: any) => ({ ...prev, ...payload.new }));
      })
      .on('postgres_changes', { 
        event: 'INSERT', 
        schema: 'public', 
        table: 'bids', 
        filter: `lot_id=eq.${lotId}` 
      }, () => {
        // Recarregar tudo para pegar o nome do perfil corretamente
        fetchLotData();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [lotId]);

  const placeBid = async (amount: number) => {
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) {
      window.location.href = '/login';
      return;
    }

    // Garantir que o perfil existe
    const { data: profile } = await supabase
      .from('profiles')
      .select('full_name')
      .eq('id', userData.user.id)
      .single();

    // Inserção minimalista para garantir compatibilidade
    const { error } = await supabase.from('bids').insert([
      {
        lot_id: lotId,
        user_id: userData.user.id,
        amount: amount
      }
    ]);

    if (error) {
      alert("Erro ao dar lance: " + error.message);
      return;
    }

    await supabase.from('lots').update({ current_price: amount }).eq('id', lotId);
  };

  return { lot, bids, loading, placeBid };
}
