const express = require("express");
const reservasRoutes = express.Router();

const reservaController = require("../controllers/reserva.controller");

reservasRoutes.post("/reserva", reservaController.cadastrarReserva);
reservasRoutes.get("/listarreservar", reservaController.listarReserva);
reservasRoutes.delete("/reserva/:id", reservaController.excluirReserva);
reservasRoutes.put("/atualizarreserva", reservaController.atualizarReserva);
module.exports = reservasRoutes;