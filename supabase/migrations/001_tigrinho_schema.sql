-- Tabela de saldos dos jogadores
CREATE TABLE IF NOT EXISTS player_balances (
  id bigserial primary key,
  user_id uuid references auth.users(id) on delete cascade,
  balance decimal(10, 2) default 100.00,
  total_deposited decimal(10, 2) default 0,
  total_withdrawn decimal(10, 2) default 0,
  created_at timestamp default now(),
  updated_at timestamp default now(),
  unique(user_id)
);

-- Tabela de histórico de jogadas
CREATE TABLE IF NOT EXISTS game_history (
  id bigserial primary key,
  user_id uuid references auth.users(id) on delete cascade,
  bet_amount decimal(10, 2),
  result varchar(10),
  multiplier decimal(5, 2),
  payout decimal(10, 2),
  reels int[] default array[0, 0, 0],
  created_at timestamp default now()
);

-- Tabela de depósitos
CREATE TABLE IF NOT EXISTS deposits (
  id bigserial primary key,
  user_id uuid references auth.users(id) on delete cascade,
  amount decimal(10, 2),
  status varchar(20) default 'completed',
  created_at timestamp default now()
);

-- Tabela de configurações do usuário
CREATE TABLE IF NOT EXISTS user_settings (
  id bigserial primary key,
  user_id uuid references auth.users(id) on delete cascade,
  sound_enabled boolean default true,
  bet_limit boolean default false,
  theme varchar(10) default 'auto',
  created_at timestamp default now(),
  updated_at timestamp default now(),
  unique(user_id)
);

-- Índices para melhor performance
CREATE INDEX IF NOT EXISTS idx_game_history_user_id ON game_history(user_id);
CREATE INDEX IF NOT EXISTS idx_game_history_created_at ON game_history(created_at);
CREATE INDEX IF NOT EXISTS idx_deposits_user_id ON deposits(user_id);
CREATE INDEX IF NOT EXISTS idx_player_balances_user_id ON player_balances(user_id);

-- RLS (Row Level Security)
ALTER TABLE player_balances ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE deposits ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_settings ENABLE ROW LEVEL SECURITY;

-- Políticas RLS
CREATE POLICY "Users can view their own balance" ON player_balances
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can view their own game history" ON game_history
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can view their own deposits" ON deposits
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can view their own settings" ON user_settings
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own settings" ON user_settings
  FOR UPDATE USING (auth.uid() = user_id);
