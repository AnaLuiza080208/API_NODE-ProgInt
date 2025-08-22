import express from 'express';
import admin from 'firebase-admin';
import { fileURLToPath } from 'url';
import path from 'path';
import { db } from './firebase.js';  // Importa o db já configurado

// Configurar __dirname no ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Inicializa Firebase Admin - removido para evitar conflito
// Você já inicializa no firebase.js, não precisa aqui

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Rotas API

// GET - pega todas as tarefas (ou itens)
app.get('/api/tarefas', async (req, res) => {
  try {
    const snapshot = await db.collection('tarefas').get();
    const tarefas = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(tarefas);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar tarefas' });
  }
});

// POST - cria uma tarefa nova
app.post('/api/tarefas', async (req, res) => {
  try {
    const { titulo, concluida = false } = req.body;
    const docRef = await db.collection('tarefas').add({ titulo, concluida });
    res.status(201).json({ id: docRef.id, titulo, concluida });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao criar tarefa' });
  }
});

// Health check simples
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor rodando em http://localhost:${PORT}`));
