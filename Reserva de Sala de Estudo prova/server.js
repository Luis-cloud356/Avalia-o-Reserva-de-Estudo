const express = require('express');
const cors = require('cors');

const alunoRoutes = require("./src/routes/aluno.routes");
const salaRoutes = require("./src/routes/sala.routes");
const reservasRoutes = require("./src/routes/reserva.routes");
const app = express();

app.use(express.json());
app.use(cors());

app.use(alunoRoutes);
app.use(salaRoutes);
app.use(reservasRoutes);
app.listen(3000, () => {
    console.log("Servidor Online");
})