import { Injectable, Logger } from '@nestjs/common';
import { createClient } from '@supabase/supabase-js';
import { faker } from '@faker-js/faker/locale/pt_BR';

@Injectable()
export class SimulationService {
  private readonly logger = new Logger(SimulationService.name);
  private supabase;

  constructor() {
    this.supabase = createClient(
      'https://einuwhbvilpfaweiwcvm.supabase.co',
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVpbnV3aGJ2aWxwZmF3ZWl3Y3ZtIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NzU2OTUyMiwiZXhwIjoyMDkzMTQ1NTIyfQ.gG7sPAP5IguzwUXevfL3tzhRvC7Gf9diThPpskr9LNE'
    );
    this.startSimulation();
  }

  private async startSimulation() {
    setInterval(() => this.runSimulation(), 15000); // Tenta um lance a cada 15 segundos
  }

  private async runSimulation() {
    try {
      // 1. Buscar lotes ativos que têm robô habilitado
      const { data: lots } = await this.supabase
        .from('lots')
        .select('*')
        .eq('bot_enabled', true);

      if (!lots || lots.length === 0) return;

      for (const lot of lots) {
        // Chance de lance (30%)
        if (Math.random() > 0.3) continue;

        // 2. Verificar se o último lance foi de um humano
        const { data: lastBid } = await this.supabase
          .from('bids')
          .select('*')
          .eq('lot_id', lot.id)
          .order('created_at', { ascending: false })
          .limit(1)
          .single();

        // Lógica de Fair Play: Se o último lance for humano e recente, o robô espera
        if (lastBid && !lastBid.is_bot) {
           const bidTime = new Date(lastBid.created_at).getTime();
           const now = new Date().getTime();
           if (now - bidTime < 60000) continue; // Espera 1 minuto se um humano deu lance
        }

        // 3. Verificar teto do robô
        const currentPrice = Number(lot.current_price);
        const maxBid = Number(lot.bot_max_bid);
        if (currentPrice >= maxBid) continue;

        // 4. CRIAR PERFIL DO ROBÔ (Para compatibilidade com banco incompleto)
        const robotId = faker.string.uuid();
        const robotName = faker.person.fullName();
        
        await this.supabase.from('profiles').upsert([
          { 
            id: robotId, 
            full_name: robotName,
            is_admin: false,
            verified: true
          }
        ]);

        // 5. Dar o lance vinculado ao perfil
        const newAmount = currentPrice + Number(lot.increment_value || 500);
        
        // Tentativa inteligente: tenta com campos extras, se falhar, tenta o básico
        const bidData: any = {
          lot_id: lot.id,
          user_id: robotId,
          amount: newAmount,
          is_bot: true,
          user_display_name: robotName // Se a coluna existir, ótimo
        };

        const { error: bidError } = await this.supabase.from('bids').insert([bidData]);

        if (bidError) {
          // Se deu erro de coluna, tenta o insert minimalista
          await this.supabase.from('bids').insert([{
            lot_id: lot.id,
            user_id: robotId,
            amount: newAmount
          }]);
        }

        // 6. Atualizar preço do lote
        await this.supabase.from('lots').update({ current_price: newAmount }).eq('id', lot.id);
        
        this.logger.log(`🤖 Robô ${robotName} deu lance de ${newAmount} no lote ${lot.title}`);
      }
    } catch (error) {
      this.logger.error('Erro na simulação:', error.message);
    }
  }
}
