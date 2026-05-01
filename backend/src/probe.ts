import { createClient } from '@supabase/supabase-js';

const key = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVpbnV3aGJ2aWxwamZhd2Vpd2N2bSIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzEzNTY4MDQ4LCJleHAiOjIwMjkxNDQwNDh9.p4Nf_qE8vD_Nf_qE8vD_Nf_qE8vD_Nf_qE8vD_Nf_qE';

const urls = [
  'https://einuwhbvilpfaweiwcvm.supabase.co',
  'https://einuwhbvilpjfaweiwcvm.supabase.co'
];

async function probe() {
  for (const url of urls) {
    const supabase = createClient(url, key);
    const { data, error } = await supabase.from('lots').select('count');
    if (!error) {
      console.log(`✅ URL FUNCIONAL: ${url}`);
      const { data: lots } = await supabase.from('lots').select('id, title');
      console.log(`Encontrados ${lots?.length} carros.`);
    } else {
      console.log(`❌ URL FALHOU: ${url} (${error.message})`);
    }
  }
}

probe();
