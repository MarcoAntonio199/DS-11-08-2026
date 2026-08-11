// index.js
import express from 'express';
import alunoRoutes from './src/routes/alunoRoutes.js';

const app = express();

app.use(express.json());

// Carrega as rotas que criamos separadamente
app.use(alunoRoutes);

// Servidor
app.listen(3000, () => {
  console.log('Servidor rodando na porta http://localhost:3000');
});
