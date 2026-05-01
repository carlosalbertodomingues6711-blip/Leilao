import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://einuwhbvilpjaweiwcvm.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVpbnV3aGJ2aWxwamZhd2Vpd2N2bSIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzEzNTY4MDQ4LCJleHAiOjIwMjkxNDQwNDh9.p4Nf_qE8vD_Nf_qE8vD_Nf_qE8vD_Nf_qE8vD_Nf_qE';

const supabase = createClient(supabaseUrl, supabaseKey);

async function check() {
  const { data, error } = await supabase.from('lots').select('id, title');
  if (error) {
    console.error('Erro ao buscar:', error);
  } else {
    console.log('Carros encontrados no banco:', data?.length || 0);
    console.log(JSON.stringify(data, null, 2));
  }
}

check();
