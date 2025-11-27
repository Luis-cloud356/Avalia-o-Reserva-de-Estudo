const mysql = require("mysql2/promise");

const connection = mysql.createPool({
       host: "localhost",
       user: "root",
       password: "",
       database: "reserva_de_sala_de_estudo"
});

module.exports = connection;