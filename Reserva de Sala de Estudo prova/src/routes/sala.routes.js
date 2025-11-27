const express = require("express");
const salaRoutes = express.Router();

const salaController = require("../controllers/sala.controller");

salaRoutes.post("/sala", salaController.cadastrarSala);
salaRoutes.get("/listarsala", salaController.listarSala);
salaRoutes.delete("/sala/:id", salaController.excluirSala);
salaRoutes.put("/atualizarsala", salaController.atualizarSala);
salaRoutes.get("/totalsala", salaController.totalPorSala);
module.exports = salaRoutes;