const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./clinica.db");

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS pacientes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT,
            telefone TEXT,
            endereco TEXT,
            nascimento TEXT,
            cpf TEXT,
            alergias TEXT,
            observacoes TEXT
        )
    `);
         
  db.run(`
    CREATE TABLE IF NOT EXISTS agenda (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        paciente_id INTEGER,
        data TEXT,
        horario TEXT,
        descricao TEXT,
        pagamento TEXT,  -- coluna adicionada
        FOREIGN KEY (paciente_id) REFERENCES pacientes(id)
    )
`);

});

module.exports = db;
