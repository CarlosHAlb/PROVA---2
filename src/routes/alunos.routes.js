const alunosController = require('../controller/alunos.controller');

const express = require('express');

const alunosRoutes = express.Router();

alunosRoutes.get('/listarAlunos',alunosController.listar); 
alunosRoutes.post('/cadastrarAluno',alunosController.cadastrar); 
alunosRoutes.delete('/excluirAluno/:id',alunosController.excluir); 
alunosRoutes.put('/atualizarAluno',alunosController.atualizar); 

module.exports = alunosRoutes;
