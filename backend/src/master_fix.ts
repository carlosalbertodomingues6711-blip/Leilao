import { createClient } from '@supabase/supabase-js';

// URL extraída da Service Role Key (f)
const supabaseUrl = 'https://einuwhbvilpfaweiwcvm.supabase.co';
const serviceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVpbnV3aGJ2aWxwZmF3ZWl3Y3ZtIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NzU2OTUyMiwiZXhwIjoyMDkzMTQ1NTIyfQ.gG7sPAP5IguzwUXevfL3tzhRvC7Gf9diThPpskr9LNE';

const supabase = createClient(supabaseUrl, serviceKey);

async function masterFix() {
  console.log('--- INICIANDO MASTER FIX (VIA SERVICE ROLE) ---');

  // 1. Criar Leilão
  const { data: auction } = await supabase.from('auctions').upsert([
    {
      id: 'a1111111-1111-1111-1111-111111111111',
      title: 'LEILÃO MASTER - ITAÚ E SANTANDER',
      status: 'open',
      start_date: new Date().toISOString(),
      end_date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString()
    }
  ]).select().single();

  const fleet = [
    { title: 'TOYOTA HILUX SRX 4X4 2022', brand: 'TOYOTA', price: 195000, img: 'https://images.unsplash.com/photo-1591147045053-999335f492b4?q=80&w=800' },
    { title: 'BMW 320I M SPORT 2024', brand: 'BMW', price: 275000, img: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=800' },
    { title: 'PORSCHE MACAN T 2023', brand: 'PORSCHE', price: 435000, img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800' },
    { title: 'JEEP COMPASS TURBO 2023', brand: 'JEEP', price: 158000, img: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?q=80&w=800' }
  ];

  for (const car of fleet) {
    const { data: lot } = await supabase.from('lots').insert([
      {
        auction_id: 'a1111111-1111-1111-1111-111111111111',
        title: car.title,
        brand: car.brand,
        model: car.title.split(' ')[1],
        year: 2022,
        initial_price: car.price,
        current_price: car.price,
        main_image: car.img,
        bank_origin: 'BANCO ITAÚ',
        bot_enabled: true,
        bot_max_bid: car.price * 1.5
      }
    ]).select().single();

    if (lot) {
      await supabase.from('bids').insert([{
        lot_id: lot.id,
        user_display_name: 'Marcos_Invest',
        amount: car.price,
        is_bot: true
      }]);
    }
  }

  console.log('--- MASTER FIX CONCLUÍDO COM SUCESSO ---');
}

masterFix();
