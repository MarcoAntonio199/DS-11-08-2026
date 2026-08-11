// src/controllers/alunoController.js

// "Banco de dados" em memória
let alunos = [];
let idAtual = 1;

export const criarAluno = (req, res) => {
  try {
    const { nome, idade, curso } = req.body; 

    if (!nome || !idade || !curso) {
      return res.status(400).json({ erro: 'Dados inválidos' });
    }

    const novoAluno = {
      id: idAtual++,
      nome,
      idade,
      curso
    };

    alunos.push(novoAluno);
    res.status(201).json(novoAluno);
  } catch (error) {
    res.status(500).json({ erro: 'Ocorreu um erro interno no servidor.' });
  }
};

export const buscarPorId = (req, res) => {
  try {
    const id = Number(req.params.id);
    const aluno = alunos.find(a => a.id === id);

    if (!aluno) {
      return res.status(404).json({ erro: 'Aluno não encontrado' });
    }

    res.json(aluno);
  } catch (error) {
    res.status(500).json({ erro: 'Ocorreu um erro interno no servidor.' });
  }
};

export const deletarAluno = (req, res) => {
  try {
    const id = Number(req.params.id);
    const indice = alunos.findIndex(a => a.id === id);

    if (indice === -1) {
      return res.status(404).json({ erro: 'Aluno não encontrado' });
    }

    alunos.splice(indice, 1);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ erro: 'Ocorreu um erro interno no servidor.' });
  }
};
