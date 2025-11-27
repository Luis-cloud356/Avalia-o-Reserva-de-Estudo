const db = require("../data/connection");

const cadastrarReserva = async (req, res) => {
    const {data_reserva, horario, id_aluno, id_sala } = req.body;

    const novaReserva = await db.query("INSERT INTO reservas VALUES (DEFAULT, ?, ?, ?, ?)", [data_reserva, horario, id_aluno, id_sala]);

    const reserva = {
        id: novaReserva[0].insertId,
        data: data_reserva,
        horario: horario,
        aluno: id_aluno,
        sala: id_sala
    }

    res.json(reserva).status(201).end();
};

const listarReserva = async (req, res) => {
    const lista = await db.query("SELECT * FROM reservas");
    res.json(lista[0]).end();
}

const excluirReserva = async (req, res) => {
          const id = req.params.id;

    try {
        const remove = await db.query("DELETE FROM reservas WHERE id = ?", [id]);

        console.log(remove);

        res.status(200).end();
    } catch (error) {
        res.status(500).json({
            msg: "Nao foi possivel excluir"
        }).end();
    }
};

const atualizarReserva = async (req, res) => {
    const {id, data_reserva, horario, id_aluno, id_sala} = req.body;

    try {
         const update = await db.query("UPDATE reservas SET data_reserva = ?, horario = ?, id_aluno = ?, id_sala = ?  WHERE id = ?", [data_reserva, horario, id_aluno, id_sala, id]);

         const info = {msg:""};

         if(update[0].affectedRows === 1) {
            info.msg = "Atualizado com Sucesso";
         }else if(update[0].affectedRows === 0) {
            info.msg = "Reserva não encontrado";
         }

         res.status(200).json(info).end();
    }catch(error) {
        console.log(error);
        
        res.status(500).end();
    }
};

module.exports = {
     cadastrarReserva,
     listarReserva,
     excluirReserva,
     atualizarReserva
}