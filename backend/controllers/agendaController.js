const db = require("../database");

module.exports = {
    // LISTAR AGENDAMENTOS
    listar(req, res) {
        db.all(
            `SELECT agenda.*, pacientes.nome AS paciente_nome
             FROM agenda 
             LEFT JOIN pacientes ON pacientes.id = agenda.paciente_id`,
            (err, rows) => {
                if (err) return res.status(500).send(err);
                res.send(rows);
            }
        );
    },

    // CRIAR AGENDAMENTO
    criar(req, res) {
        const { paciente_id, data, horario, descricao, pagamento } = req.body;

        db.run(
            `INSERT INTO agenda (paciente_id, data, horario, descricao, pagamento) 
             VALUES (?, ?, ?, ?, ?)`,
            [paciente_id, data, horario, descricao, pagamento],
            function (err) {
                if (err) return res.status(500).send(err);
                res.send({ id: this.lastID });
            }
        );
    },

    // EDITAR AGENDAMENTO
    editar(req, res) {
        const id = req.params.id;
        const { paciente_id, data, horario, descricao, pagamento } = req.body;

        db.run(
            `UPDATE agenda 
             SET paciente_id=?, data=?, horario=?, descricao=?, pagamento=? 
             WHERE id=?`,
            [paciente_id, data, horario, descricao, pagamento, id],
            function (err) {
                if (err) return res.status(500).send(err);
                res.send({ updated: true });
            }
        );
    },

    // DELETAR AGENDAMENTO
    deletar(req, res) {
        const id = req.params.id;

        db.run(
            "DELETE FROM agenda WHERE id=?",
            id,
            function (err) {
                if (err) return res.status(500).send(err);
                res.send({ deleted: true });
            }
        );
    }
};
