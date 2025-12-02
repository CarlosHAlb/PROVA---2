const db = require('../data/connection');

const listar = async (req, res) => {
  const fun = await db.query("SELECT * FROM equipamentos")
  res.status(200).send(fun[0]).end();
};

const cadastrar = async (req, res) => {
    const { nome, categoria, quantidade } = req.body;
    if (!nome || !categoria || !quantidade) {
        return res.status(400).send({erro: "os campos sao obrigatorios"});
    }
    if (quantidade < 1) {
        return res.status(400).send({erro: "a quantidade deve ser no minimo 1"});
    }

    try {
        const novoEquipamento = await db.query("INSERT INTO equipamentos VALUES (DEFAULT, ?, ?, ?)", [nome, categoria, quantidade]);

        res.send({
            id: novoEquipamento[0].insertId,
            nome: nome,
            categoria: categoria,
            quantidade: quantidade
        }).end();

    } catch (erro) {
        res.status(500).send({erro: "erro ao cadastrar equipamento"});
    }
};

const excluir = async (req, res) => {
    const idEQPM = req.params.id;
    try {
        const delEQPM = await db.query("DELETE FROM equipamentos WHERE id = ?", [idEQPM]);

        const info = { msg: "" };
        if (delEQPM[0].affectedRows === 1) {
            info.msg = "Excluído com sucesso";
        } else if (delEQPM[0].affectedRows === 0) {
            info.msg = "equipamento nao encontrado";
        }

        res.status(200).json(info);

    } catch (error) {
        console.log(error);
        const info = { msg: "" };

        if (error.code === "ECONNREFUSED") {
            info.msg = "ha um erro de comunicaçao";
        }

        res.status(500).json(info);
    }
};

const atualizar = async (req, res) => {
    const {id, nome, categoria, quantidade} = req.body;

    try {
        const atualiza = await db.query("UPDATE equipamentos SET nome = ?, categoria = ?, quantidade = ? WHERE id = ?", [nome, categoria, quantidade, id]);
        const info = { msg: "" };
        if (atualiza[0].affectedRows === 0) {
            info.msg = "Nenhum Equipamento Encontrado";
        } else if (atualiza[0].affectedRows === 1) {
            info.msg = "Equipamento Atualizado com Sucesso";
        }

        res.status(200).json(info).end();

    } catch (error) {
        console.log(error);

         const info = {msg: ""};

        if(error.code === "ECONNREFUSED"){
            info.msg = "ha um erro de comunicaçao";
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