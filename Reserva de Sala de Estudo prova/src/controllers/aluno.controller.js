const db = require("../data/connection");

const cadastrarAluno = async (req, res) => {
    const {nome, turma } = req.body;

    const novoAluno = await db.query("INSERT INTO aluno VALUES (DEFAULT, ?, ?)", [nome, turma]);

    const aluno = {
        id: novoAluno[0].insertId,
        nome: nome,
        turma: turma
    }

    res.json(aluno).status(201).end();
}

const listarAluno = async (req, res) => {
    const lista = await db.query("SELECT * FROM aluno");
    res.json(lista[0]).end();
}

const excluirAluno = async (req, res) => {
          const id = req.params.id;

    try {
        const remove = await db.query("DELETE FROM aluno WHERE id = ?", [id]);

        console.log(remove);

        res.status(200).end();
    } catch (error) {
        res.status(500).json({
            msg: "Nao foi possivel excluir"
        }).end();
    }
};

const atualizarAluno = async (req, res) => {
    const {id, nome, turma} = req.body;

    try {
         const update = await db.query("UPDATE aluno SET nome = ?, turma = ? WHERE id = ?", [nome, turma, id]);

         const info = {msg:""};

         if(update[0].affectedRows === 1) {
            info.msg = "Atualizado com Sucesso";
         }else if(update[0].affectedRows === 0) {
            info.msg = "Aluno não encontrado";
         }

         res.status(200).json(info).end();
    }catch(error) {
        console.log(error);
        
        res.status(500).end();
    }
};

const totalPorAluno = async (req, res) => {
    try{
        const resultado = await db.query("SELECT COUNT(reservas.id) AS Total_Reserva_Aluno FROM aluno INNER JOIN reservas ON aluno.id_aluno = reservas.id_aluno");

        res.status(200).json(resultado[0]);
    }catch(error) {
        console.log(error);

        res.status(500).end();
    }
}


  module.exports = {
    cadastrarAluno,
    listarAluno,
    excluirAluno,
    atualizarAluno,
    totalPorAluno
    
  }