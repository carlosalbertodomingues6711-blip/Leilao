"use client";

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function DebugPage() {
  const [status, setStatus] = useState<any>({ loading: true });

  useEffect(() => {
    async function test() {
      const results: any = {};
      
      try {
        // Teste 1: Buscar contagem de lotes
        const { count, error: countError } = await supabase.from('lots').select('*', { count: 'exact', head: true });
        results.lotsCount = count;
        results.lotsError = countError;

        // Teste 2: Buscar 1 lote para ver os campos
        const { data: sample, error: sampleError } = await supabase.from('lots').select('*').limit(1);
        results.sample = sample;
        results.sampleError = sampleError;

        // Teste 3: Verificar URL
        results.url = (supabase as any).supabaseUrl;

      } catch (e: any) {
        results.exception = e.message;
      }

      setStatus({ loading: false, ...results });
    }
    test();
  }, []);

  return (
    <div className="p-20 font-mono text-xs bg-black text-green-500 min-h-screen">
      <h1 className="text-2xl mb-10 uppercase font-black">Sistema de Diagnóstico Landrini</h1>
      
      {status.loading ? (
        <p className="animate-pulse">Sondando Banco de Dados...</p>
      ) : (
        <div className="space-y-10">
          <div className="border border-green-500/30 p-6 rounded-xl">
            <p className="text-white mb-2 underline">Status de Conexão:</p>
            <p>URL: {status.url}</p>
            <p>Quantidade de Lotes Detectados: <span className="text-white font-bold">{status.lotsCount ?? 0}</span></p>
          </div>

          {status.lotsError && (
             <div className="border border-red-500/30 p-6 rounded-xl text-red-500">
                <p className="underline mb-2">Erro Detectado (Importante):</p>
                <p>{JSON.stringify(status.lotsError, null, 2)}</p>
                <p className="mt-4 text-white">DICA: Se o erro for "policy", precisamos ativar a permissão de leitura pública.</p>
             </div>
          )}

          <div className="border border-green-500/30 p-6 rounded-xl overflow-hidden">
            <p className="text-white mb-2 underline">Dados Brutos (Primeiro Carro):</p>
            <pre className="whitespace-pre-wrap">{JSON.stringify(status.sample, null, 2)}</pre>
          </div>
        </div>
      )}
    </div>
  );
}
