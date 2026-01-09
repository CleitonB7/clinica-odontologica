const db = require("../database");

module.exports = {
    listar(req, res) {
        db.all("SELECT * FROM pacientes", (err, rows) => {
            if (err) return res.status(500).send(err);
            res.send(rows);
        });
    },

    criar(req, res) {
        const { nome, telefone, endereco, nascimento, cpf, alergias, observacoes } = req.body;
        db.run(
            `INSERT INTO pacientes (nome, telefone, endereco, nascimento, cpf, alergias, observacoes) 
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [nome, telefone, endereco, nascimento, cpf, alergias, observacoes],
            function (err) {
                if (err) return res.status(500).send(err);
                res.send({ id: this.lastID });
            }
        );
    },

    editar(req, res) {
        const id = req.params.id;
        const { nome, telefone, endereco, nascimento, cpf, alergias, observacoes } = req.body;

        db.run(
            `UPDATE pacientes SET nome=?, telefone=?, endereco=?, nascimento=?, cpf=?, alergias=?, observacoes=? WHERE id=?`,
            [nome, telefone, endereco, nascimento, cpf, alergias, observacoes, id],
            function (err) {
                if (err) return res.status(500).send(err);
                res.send({ updated: true });
            }
        );
    },

    deletar(req, res) {
        const id = req.params.id;

        db.run("DELETE FROM pacientes WHERE id=?", id, function (err) {
            if (err) return res.status(500).send(err);
            res.send({ deleted: true });
        });
    }
};
