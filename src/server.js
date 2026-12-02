require('dotenv').config();
const express = require('express');
const osRoutes = require('./src/routes/osRoutes');

const app = express();
const PORT = process.env.APP_PORT || 3000;

app.use(express.json());
app.use('/api', osRoutes);

app.listen(PORT, () => {
  console.log(`Servidor TechOS rodando em http://localhost:${PORT}`);
});