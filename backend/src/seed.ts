import { createClient } from '@supabase/supabase-js';
import { faker } from '@faker-js/faker/locale/pt_BR';

const supabase = createClient(
  'https://einuwhbvilpfaweiwcvm.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVpbnV3aGJ2aWxwZmF3ZWl3Y3ZtIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NzU2OTUyMiwiZXhwIjoyMDkzMTQ1NTIyfQ.gG7sPAP5IguzwUXevfL3tzhRvC7Gf9diThPpskr9LNE'
);

async function seed() {
  console.log('🚀 Iniciando Super Seed (Modo Compatibilidade)...');

  // 1. Criar Leilão Mestre
  const { data: auction } = await supabase.from('auctions').insert([
    { title: 'LEILÃO DE ELITE - RECUPERADOS FINANCEIROS', description: 'Veículos selecionados de grandes instituições.' }
  ]).select().single();

  if (!auction) return;

  const cars = [
    { title: 'BMW M3 COMPETITION 2024', brand: 'BMW', price: 550000 },
    { title: 'PORSCHE 911 CARRERA S 2023', brand: 'PORSCHE', price: 890000 },
    { title: 'TOYOTA HILUX SRX 2024', brand: 'TOYOTA', price: 280000 },
    { title: 'MERCEDES-BENZ G63 AMG 2023', brand: 'MERCEDES', price: 1200000 }
  ];

  for (const car of cars) {
    // 2. Inserir Lote
    const { data: lot } = await supabase.from('lots').insert([{
      auction_id: auction.id,
      title: car.title,
      brand: car.brand,
      initial_price: car.price,
      current_price: car.price,
      increment_value: 5000,
      main_image: `https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800`,
      bot_enabled: true,
      bot_max_bid: car.price * 1.5,
      bank_origin: 'BANCO ITAÚ'
    }]).select().single();

    if (lot) {
      // 3. Criar 3 lances iniciais para dar volume
      for (let i = 0; i < 3; i++) {
        const robotId = faker.string.uuid();
        const robotName = faker.person.fullName();
        
        // Criar perfil do robô
        await supabase.from('profiles').upsert([{ id: robotId, full_name: robotName }]);

        // Inserir lance (Tentativa de compatibilidade)
        const amount = car.price + (i + 1) * 5000;
        await supabase.from('bids').insert([{
          lot_id: lot.id,
          user_id: robotId,
          amount: amount
        }]);

        // Atualizar preço
        await supabase.from('lots').update({ current_price: amount }).eq('id', lot.id);
      }
    }
  }

  console.log('✅ Banco populado com sucesso e robôs prontos!');
}

seed();
