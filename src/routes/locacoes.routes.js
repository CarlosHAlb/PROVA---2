const locacoesController = require('../controller/locacoes.controller');


const express = require('express');

const locacoesRoutes = express.Router();

locacoesRoutes.get('/listarLocacoes',locacoesController.listar);
locacoesRoutes.post('/cadastrarLocacao',locacoesController.cadastrar);
locacoesRoutes.delete('/excluirLocacao/:id',locacoesController.excluir);
locacoesRoutes.put('/atualizarLocacao',locacoesController.atualizar);

module.exports = locacoesRoutes;
