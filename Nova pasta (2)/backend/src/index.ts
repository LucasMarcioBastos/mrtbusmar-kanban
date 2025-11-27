import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => res.json({ ok: true }));

// placeholder routes
app.post('/api/auth/login', (req, res) => {
  // implement auth: return JWT after validation
  res.json({ message: 'login placeholder' });
});

app.get('/api/statuses', (_req, res) => {
  res.json([
    { id:1, key:'chegou_matriz', label:'Chegou / Aguardando', order:1 },
    { id:2, key:'em_producao_matriz', label:'Em Produção - Matriz', order:2 },
    { id:3, key:'finalizado_matriz', label:'Finalizado - Matriz', order:3 },
    { id:4, key:'recebido_filial', label:'Recebido - Filial', order:4 },
    { id:5, key:'em_producao_filial', label:'Em Produção - Filial', order:5 },
    { id:6, key:'finalizado_filial', label:'Finalizado - Filial', order:6 }
  ]);
});

io.on('connection', (socket) => {
  console.log('socket connected', socket.id);
  socket.on('disconnect', () => console.log('socket disconnected', socket.id));
});

const port = process.env.PORT || 4000;
server.listen(port, () => console.log('Server running on port', port));
