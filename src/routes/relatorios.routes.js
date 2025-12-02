const relatoriosController = require('../controller/relatorios.controller');

const express = require('express');

const relatoriosRoutes = express.Router();

relatoriosRoutes.get('/locacoesCategorias',relatoriosController.locCategorias); 
relatoriosRoutes.get('/locacoesAlunos',relatoriosController.locAlunos); 
relatoriosRoutes.get('/locacoesEquipamento',relatoriosController.locEquipamento); 

module.exports = relatoriosRoutes;