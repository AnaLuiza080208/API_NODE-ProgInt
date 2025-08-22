
import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { db } from './firebase.js';

dotenv.config();

const app = express();
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, 'public')));


app.get('/api/tarefas', async (req, res) => {
  const snapshot = await db.collection('tarefas').get();
  const tarefas = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  res.json(tarefas);
});


app.post('/api/tarefas', async (req, res) => {
  const { titulo, concluida = false } = req.body;
  const docRef = await db.collection('tarefas').add({ titulo, concluida });
  res.status(201).json({ id: docRef.id, titulo, concluida });
});


app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor rodando em http://localhost:${PORT}`));
