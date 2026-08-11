// src/routes/alunoRoutes.js
import express from 'express';
import { criarAluno, buscarPorId, deletarAluno } from '../controllers/alunoController.js';

const router = express.Router();

router.post('/alunos', criarAluno);
router.get('/alunos/:id', buscarPorId);
router.delete('/alunos/:id', deletarAluno);

export default router;
