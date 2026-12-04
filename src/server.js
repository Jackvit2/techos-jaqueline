require('dotenv').config();
const path = require('path');
const express = require('express');
const osRoutes = require('./routers/osRoutes');

const app = express();
const PORT = process.env.APP_PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Libera as telas da pasta views
app.use(express.static(path.join(__dirname, 'views')));

// Rotas da API
app.use('/api', osRoutes);

// Quando acessar http://localhost:3000, abre o dashboard.html direto
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'dashboard.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor TechOS rodando em http://localhost:${PORT}`);
});