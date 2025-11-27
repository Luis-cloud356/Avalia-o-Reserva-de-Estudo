const db = require("../data/connection");

const cadastrarSala = async (req, res) => {
    const {nome, capacidade } = req.body;

    const novaSala = await db.query("INSERT INTO sala VALUES (DEFAULT, ?, ?)", [nome, capacidade]);

    const sala = {
        id: novaSala[0].insertId,
        nome: nome,
        capacidade: capacidade
    }

    res.json(sala).status(201).end();
}

const listarSala = async (req, res) => {
    const lista = await db.query("SELECT * FROM sala");
    res.json(lista[0]).end();
}

const excluirSala = async (req, res) => {
          const id = req.params.id;

    try {
        const remove = await db.query("DELETE FROM sala WHERE id = ?", [id]);

        console.log(remove);

        res.status(200).end();
    } catch (error) {
        res.status(500).json({
            msg: "Nao foi possivel excluir"
        }).end();
    }
};

const atualizarSala = async (req, res) => {
    const {id_sala, nome, capacidade} = req.body;

    try {
         const update = await db.query("UPDATE sala SET nome = ?, capacidade = ? WHERE id_sala = ?", [nome, capacidade, id_sala]);

         const info = {msg:""};

         if(update[0].affectedRows === 1) {
            info.msg = "Atualizado com Sucesso";
         }else if(update[0].affectedRows === 0) {
            info.msg = "Sala não encontrada";
         }

         res.status(200).json(info).end();
    }catch(error) {
        console.log(error);
        
        res.status(500).end();
    }
};

const totalPorSala = async(req, res) => {

    try{
        const totalSala = await db.query("SELECT COUNT(reservas.id) AS Total_Reservas_sala FROM sala INNER JOIN reservas ON sala.id_sala = resevas.id_sala");

        res.status(200).json(totalSala[0]);
    }catch (erro) {
        res.status(500).json({erro: erro.message})
    }
}

module.exports = {
    cadastrarSala,
    listarSala,
    excluirSala,
    atualizarSala,
    totalPorSala
}