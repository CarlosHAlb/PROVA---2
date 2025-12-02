const db = require('../data/connection');

const listar = async (req, res) => {
  const fun = await db.query("SELECT * FROM locacoes")
  res.status(200).send(fun[0]).end();
};

const cadastrar = async (req, res) => {
    const { data_locacao, data_devolucao, id_aluno, id_equipamento } = req.body;

    if (!data_locacao || !data_devolucao || !id_aluno || !id_equipamento) {
        return res.status(400).send({ erro: "os campos sao obrigatorios" });
    }

    try {
        const novaLocacao = await db.query("INSERT INTO locacoes VALUES (DEFAULT, ?, ?, ?, ?)", [data_locacao, data_devolucao, id_aluno, id_equipamento]);

        res.send({
            id: novaLocacao[0].insertId,
            data_locacao: data_locacao,
            data_devolucao: data_devolucao,
            id_aluno: id_aluno,
            id_equipamento: id_equipamento
        }).end();

    } catch (erro) {
        res.status(500).send({erro: "erro ao cadastrar locação"});
    }
};

const excluir = async (req, res) => {
    const idLocacao = req.params.id;

    try {
        const delLocacao = await db.query("DELETE FROM locacoes WHERE id = ?", [idLocacao]);
        const info = { msg: "" };

        if (delLocacao[0].affectedRows === 1) {
            info.msg = "excluido com sucesso";
        } else if (delLocacao[0].affectedRows === 0) {
            info.msg = "locaçao nao encontrada";
        }

        res.status(200).json(info);

    } catch (error) {
        console.log(error);
        const info = {msg: ""};
        if (error.code === "ECONNREFUSED") {
            info.msg = "Há um erro de comunicação";
        }

        res.status(500).json(info);
    }
};

const atualizar = async (req, res) => {
    const {id, data_locacao, data_devolucao, id_aluno, id_equipamento} = req.body;

    try {
        const [atualiza] = await db.query("UPDATE locacoes SET data_locacao = ?, data_devolucao = ?, id_aluno = ?, id_equipamento = ? WHERE id = ?", [data_locacao, data_devolucao, id_aluno, id_equipamento, id]);
        const info = {msg: ""};
        if (atualiza.affectedRows === 0) {
            info.msg = "nenhuma locaçao encontrada";
        } else if (atualiza.affectedRows === 1) {
            info.msg = "locação atualizada com sucesso";
        }

        res.status(200).json(info).end();

    } catch (error) {
        console.log(error);

        const info = { msg: "" };

        if (error.code === "ECONNREFUSED") {
            info.msg = "ha um erro de comunicaçao";
        } else {
            info.msg = "erro ao atualizar locaçao";
            console.log(error);
        }

        res.status(500).json(info).end();
    }
};

module.exports = {
 listar,
 cadastrar,
 excluir,
 atualizar
}