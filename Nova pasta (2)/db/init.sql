-- Init schema for MRTBUSMAR kanban system (no financial fields)
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE roles (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) UNIQUE NOT NULL
);

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role_id INT REFERENCES roles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE statuses (
  id SERIAL PRIMARY KEY,
  key VARCHAR(50) UNIQUE NOT NULL,
  label VARCHAR(100) NOT NULL,
  column_order INT NOT NULL
);

CREATE TABLE cards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT,
  client TEXT NOT NULL,
  description TEXT,
  quantity INT NOT NULL DEFAULT 1,
  created_by UUID REFERENCES users(id),
  current_status INT REFERENCES statuses(id),
  origin VARCHAR(20),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE card_history (
  id SERIAL PRIMARY KEY,
  card_id UUID REFERENCES cards(id) ON DELETE CASCADE,
  from_status INT REFERENCES statuses(id),
  to_status INT REFERENCES statuses(id),
  changed_by UUID REFERENCES users(id),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- seed statuses
INSERT INTO statuses (key, label, column_order) VALUES
('chegou_matriz','Chegou / Aguardando',1),
('em_producao_matriz','Em Produção - Matriz',2),
('finalizado_matriz','Finalizado - Matriz',3),
('recebido_filial','Recebido - Filial',4),
('em_producao_filial','Em Produção - Filial',5),
('finalizado_filial','Finalizado - Filial',6);
