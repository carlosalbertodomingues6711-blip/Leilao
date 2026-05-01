import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://einuwhbvilpjfaweiwcvm.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVpbnV3aGJ2aWxwamZhd2Vpd2N2bSIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzEzNTY4MDQ4LCJleHAiOjIwMjkxNDQwNDh9.p4Nf_qE8vD_Nf_qE8vD_Nf_qE8vD_Nf_qE8vD_Nf_qE';

const supabase = createClient(supabaseUrl, supabaseKey);

async function solveAll() {
  console.log('--- INICIANDO RESOLUÇÃO COMPLETA (CARTA BRANCA) ---');

  // 1. Criar Leilão Mestre (Itaú)
  const { data: auction } = await supabase.from('auctions').upsert([
    {
      id: 'a1111111-1111-1111-1111-111111111111',
      title: 'LEILÃO DE RETOMADOS - ITAÚ E SANTANDER',
      status: 'open',
      start_date: new Date().toISOString(),
      end_date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString()
    }
  ]).select().single();

  // 2. Inserir Frota de Elite
  const fleet = [
    { title: 'TOYOTA HILUX SRX 4X4 2022', brand: 'TOYOTA', price: 195000, img: 'https://images.unsplash.com/photo-1591147045053-999335f492b4?q=80&w=800' },
    { title: 'BMW 320I M SPORT 2024', brand: 'BMW', price: 275000, img: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=800' },
    { title: 'JEEP COMPASS TURBO 2023', brand: 'JEEP', price: 158000, img: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?q=80&w=800' },
    { title: 'PORSCHE MACAN 2023', brand: 'PORSCHE', price: 430000, img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800' },
    { title: 'VW AMAROK V6 2021', brand: 'VW', price: 165000, img: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=800' },
    { title: 'HONDA CIVIC TOURING 2022', brand: 'HONDA', price: 142000, img: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?q=80&w=800' }
  ];

  console.log('Inserindo veículos...');
  for (const car of fleet) {
    const { data: lot, error } = await supabase.from('lots').insert([
      {
        auction_id: 'a1111111-1111-1111-1111-111111111111',
        title: car.title,
        brand: car.brand,
        model: car.title.split(' ')[1],
        year: 2022,
        initial_price: car.price - 10000,
        current_price: car.price,
        main_image: car.img,
        bank_origin: 'BANCO ITAÚ',
        bot_enabled: true,
        bot_max_bid: car.price * 1.3
      }
    ]).select().single();

    if (lot) {
      // Inserir lance do robô para dar movimento
      await supabase.from('bids').insert([{
        lot_id: lot.id,
        user_display_name: 'Invest_Alpha',
        amount: car.price,
        is_bot: true
      }]);
    } else {
      console.error(`Erro ao inserir ${car.title}:`, error?.message);
    }
  }

  console.log('--- RESOLUÇÃO CONCLUÍDA ---');
}

solveAll();
