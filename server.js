import express from 'express';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const app = express();
app.use(express.json());


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, 'public')));

const db = await mysql.createConnection({
host: process.env.DB_HOST,
user: process.env.DB_USER,
password: process.env.DB_PASS,
database: process.env.DB_NAME
});
console.log('✅ MySQL conectado');

await db.query(`CREATE TABLE IF NOT EXISTS tarefas (
id INT AUTO_INCREMENT PRIMARY KEY,
titulo VARCHAR(255) NOT NULL,
concluida BOOLEAN DEFAULT false
)`);

app.get('/api/tarefas', async (req, res) => {
const [rows] = await db.query('SELECT * FROM tarefas');
res.json(rows);
});


app.post('/api/tarefas', async (req, res) => {
const { titulo, concluida } = req.body;
const [result] = await db.query('INSERT INTO tarefas (titulo, concluida) VALUES (?, ?)', [titulo, concluida || false]);
res.status(201).json({ id: result.insertId, titulo, concluida: concluida || false });
});

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor rodando em http://localhost:${PORT}`));