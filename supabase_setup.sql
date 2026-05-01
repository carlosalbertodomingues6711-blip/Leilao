-- 1. Tabela de Perfis (Extensão do Auth)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT,
  cpf TEXT UNIQUE,
  rg TEXT,
  gender TEXT,
  birth_date DATE,
  cell_phone TEXT,
  fixed_phone TEXT,
  bid_limit INTEGER DEFAULT 2,
  is_admin BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 2. Tabela de Leilões
CREATE TABLE auctions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  start_date TIMESTAMP WITH TIME ZONE NOT NULL,
  end_date TIMESTAMP WITH TIME ZONE NOT NULL,
  status TEXT DEFAULT 'scheduled', -- scheduled, active, closed
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. Tabela de Lotes (Veículos)
CREATE TABLE lots (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  auction_id UUID REFERENCES auctions ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  initial_price DECIMAL(12,2) NOT NULL,
  current_price DECIMAL(12,2) NOT NULL,
  increment_value DECIMAL(12,2) DEFAULT 500.00,
  year TEXT,
  brand TEXT,
  model TEXT,
  km TEXT,
  fuel TEXT,
  status TEXT DEFAULT 'open', -- open, sold, unsellable
  main_image TEXT,
  images TEXT[], -- Array de URLs
  end_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. Tabela de Lances
CREATE TABLE bids (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  lot_id UUID REFERENCES lots ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users,
  amount DECIMAL(12,2) NOT NULL,
  is_bot BOOLEAN DEFAULT FALSE,
  user_display_name TEXT, -- Ex: J***o
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ATIVAR REAL-TIME PARA LANCES E LOTES
ALTER PUBLICATION supabase_realtime ADD TABLE lots;
ALTER PUBLICATION supabase_realtime ADD TABLE bids;

-- RLS (SEGURANÇA)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE auctions ENABLE ROW LEVEL SECURITY;
ALTER TABLE lots ENABLE ROW LEVEL SECURITY;
ALTER TABLE bids ENABLE ROW LEVEL SECURITY;

-- POLÍTICAS
CREATE POLICY "Leilões visíveis para todos" ON auctions FOR SELECT USING (true);
CREATE POLICY "Lotes visíveis para todos" ON lots FOR SELECT USING (true);
CREATE POLICY "Lances visíveis para todos" ON bids FOR SELECT USING (true);
CREATE POLICY "Usuários podem ver seu próprio perfil" ON profiles FOR SELECT USING (auth.uid() = id);
