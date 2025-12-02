const equipamentosController = require('../controller/equipamentos.controller');


const express = require('express');

const equipamentosRoutes = express.Router();

equipamentosRoutes.get('/listarEquipamentos',equipamentosController.listar); 
equipamentosRoutes.post('/cadastrarEquipamento',equipamentosController.cadastrar); 
equipamentosRoutes.delete('/excluirEquipamento/:id',equipamentosController.excluir); 
equipamentosRoutes.put('/atualizarEquipamento',equipamentosController.atualizar); 

module.exports = equipamentosRoutes;
