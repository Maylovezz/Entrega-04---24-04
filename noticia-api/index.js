
// index.js
const express = require('express');
const db      = require('./db');

const app  = express();
const PORT = 3000;

app.use(express.json());

// GET /noticias → lista todas
app.get('/noticias', (req, res) => {
  const noticias = db.prepare('SELECT * FROM noticias').all();
  res.json(noticias);
});

// GET /noticias/:id → busca uma
app.get('/noticias/:id', (req, res) => {
  const noticia = db.prepare(
    'SELECT * FROM noticias WHERE id = ?'
  ).get(req.params.id);
  if (!noticia) return res.status(404).json({ erro: 'Não encontrada' });
  res.json(noticia);
});

// POST /noticias → cria uma nova
app.post('/noticias', (req, res) => {
  const { titulo, texto } = req.body;
  const result = db.prepare(
    'INSERT INTO noticias (titulo, texto) VALUES (?, ?)'
  ).run(titulo, texto);
  res.status(201).json({ id: result.lastInsertRowid, titulo, texto });
});

// PUT /noticias/:id → edita uma
app.put('/noticias/:id', (req, res) => {
  const { titulo, texto } = req.body;
  db.prepare(
    'UPDATE noticias SET titulo=?, texto=? WHERE id=?'
  ).run(titulo, texto, req.params.id);
  res.json({ mensagem: 'Notícia atualizada!' });
});

// DELETE /noticias/:id → apaga uma
app.delete('/noticias/:id', (req, res) => {
  db.prepare('DELETE FROM noticias WHERE id=?').run(req.params.id);
  res.json({ mensagem: 'Notícia apagada!' });
});

app.listen(PORT, () => {
  console.log('Servidor rodando na porta ' + PORT);
});

