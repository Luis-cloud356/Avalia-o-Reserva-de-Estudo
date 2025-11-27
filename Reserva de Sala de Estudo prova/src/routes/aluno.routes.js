const express = require("express");
const alunoRoutes = express.Router();

const alunoController = require("../controllers/aluno.controller");

alunoRoutes.post("/aluno", alunoController.cadastrarAluno);
alunoRoutes.get("/listaraluno", alunoController.listarAluno);
alunoRoutes.delete("/aluno/:id", alunoController.excluirAluno);
alunoRoutes.put("/atualizaraluno", alunoController.atualizarAluno);
alunoRoutes.get("/totalaluno", alunoController.totalPorAluno);
module.exports = alunoRoutes;