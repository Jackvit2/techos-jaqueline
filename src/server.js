const express = require('express');
const app = express();
const ordemServicoRoutes = require('./routers/ordemServicoRoutes');

app.use(express.json());
app.use('/ordens-servico', ordemServicoRoutes);

module.exports = app;