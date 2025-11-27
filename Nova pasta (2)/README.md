# MRTBUSMAR - Kanban (scaffold)

Este é um esqueleto de projeto para o sistema Kanban de produção (MRTBUSMAR).
Inclui um backend Node.js + TypeScript simples, um frontend React + Vite e um docker-compose para rodar localmente.

## Estrutura
- backend/: servidor Express (placeholder)
- frontend/: app React (Kanban demo)
- docker-compose.yml: backend + frontend + postgres
- db/init.sql: esquema inicial do Postgres (SEM CAMPOS FINANCEIROS)

## Rodando localmente (com Docker)
1. Copie `.env.example` para backend/.env e ajuste variáveis.
2. Rode `docker-compose up --build` na raiz do projeto.
3. Frontend estará disponível em http://localhost:3000 e backend em http://localhost:4000

## Próximo passo
- Implementar autenticação completa (JWT + hash de senhas)
- Implementar endpoints de cards (CRUD) e histórico
- Conectar frontend com API real (em vez de demos)
- Configurar deploy (Render / Vercel / Railway)
