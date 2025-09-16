const express = require('express');
const cors = require('cors');
const { runScrapping } = require('./app');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rota de teste
app.get('/', async (req, res) => {
  try {
    console.log('Iniciando busca de proposições...');
    const data = await runScrapping();
    res.json({
      message: 'API do Monitor de Atividade Parlamentar',
      status: 'online',
      timestamp: new Date().toISOString(),
      totalProposicoes: data.length,
      data: data
    });
  } catch (error) {
    console.error('Erro na rota principal:', error);
    res.status(500).json({
      error: 'Erro ao processar proposições',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// Rota de health check
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Middleware de tratamento de erros
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Erro interno do servidor',
    message: err.message
  });
});

// Middleware para rotas não encontradas - usando uma função que captura todas as rotas
app.use((req, res) => {
  res.status(404).json({
    error: 'Rota não encontrada',
    path: req.originalUrl
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🏠 API: http://localhost:${PORT}`);
}); 