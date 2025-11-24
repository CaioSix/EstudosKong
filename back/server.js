const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// habilita JSON no body
app.use(express.json());

app.use(
  cors({
    origin: '*',
  })
);

// "Banco de dados" em memória
let names = ['Caio', 'Maria', 'João'];

app.get('/', (req, res) => {
  res.send('API de cadastro de nomes está rodando 🚀');
});


app.get('/api/names', (req, res) => {
  res.json({ names });
});

/**
 * POST /api/names
 * Body: { "name": "algum nome" }
 * Adiciona um novo nome na lista
 */
app.post('/api/names', (req, res) => {
  const { name } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({ error: 'O campo "name" é obrigatório.' });
  }

  const trimmed = name.trim();

  // se não quiser permitir repetido, descomenta o if abaixo:
  // if (names.includes(trimmed)) {
  //   return res.status(400).json({ error: 'Esse nome já está cadastrado.' });
  // }

  names.push(trimmed);

  res.status(201).json({
    message: `Nome "${trimmed}" cadastrado com sucesso.`,
    names,
  });
});

/**
 * DELETE /api/names/:index
 * Remove pelo índice na lista
 */
app.delete('/api/names/:index', (req, res) => {
  const index = Number(req.params.index);

  if (Number.isNaN(index) || index < 0 || index >= names.length) {
    return res.status(400).json({ error: 'Índice inválido.' });
  }

  const removed = names.splice(index, 1);

  res.json({
    message: `Nome "${removed[0]}" removido com sucesso.`,
    names,
  });
});

app.listen(PORT, () => {
  console.log(`✅ Backend rodando em http://localhost:${PORT}`);
});
