// Estrutura inicial do backend monolítico (Node.js + Express)
// Arquivos principais da pasta "backend"

// server.js
const express = require('express');
const app = express();
const routes = require('./src/routes');
const cors = require('cors');
app.use(cors());
app.use(express.json());
app.use('/', routes);
app.listen(3000, () => console.log('API rodando na porta 3000')); 

/* -------------------------- src/routes.js -------------------------- */
const express = require('express');
const router = express.Router();

const PacienteController = require('./controllers/PacienteController');
const AgendaController = require('./controllers/AgendaController');

// Rotas Pacientes
router.get('/pacientes', PacienteController.listar);
router.post('/pacientes', PacienteController.criar);
router.put('/pacientes/:id', PacienteController.editar);
router.delete('/pacientes/:id', PacienteController.deletar);

// Rotas Agenda
router.get('/agenda', AgendaController.listar);
router.post('/agenda', AgendaController.criar);
router.put('/agenda/:id', AgendaController.editar);
router.delete('/agenda/:id', AgendaController.deletar);

module.exports = router;

/* -------------------------- src/database.js -------------------------- */
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./clinica.db');
module.exports = db;

/* -------------------- src/controllers/PacienteController.js -------------------- */
const db = require('../database');

module.exports = {
  listar(req, res) {
    db.all('SELECT * FROM pacientes', [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      res.json(rows);
    });
  },

  criar(req, res) {
    const { nome, telefone, endereco, nascimento, cpf } = req.body;
    db.run(
      'INSERT INTO pacientes (nome, telefone, endereco, nascimento, cpf) VALUES (?, ?, ?, ?, ?)',
      [nome, telefone, endereco, nascimento, cpf],
      function (err) {
        if (err) return res.status(500).json({ erro: err.message });
        res.json({ id: this.lastID });
      }
    );
  },

  editar(req, res) {
    const { id } = req.params;
    const { nome, telefone, endereco, nascimento, cpf } = req.body;
    db.run(
      'UPDATE pacientes SET nome=?, telefone=?, endereco=?, nascimento=?, cpf=? WHERE id=?',
      [nome, telefone, endereco, nascimento, cpf, id],
      function (err) {
        if (err) return res.status(500).json({ erro: err.message });
        res.json({ alterado: true });
      }
    );
  },

  deletar(req, res) {
    const { id } = req.params;
    db.run('DELETE FROM pacientes WHERE id=?', [id], function (err) {
      if (err) return res.status(500).json({ erro: err.message });
      res.json({ deletado: true });
    });
  }
};

/* ------------------------- src/controllers/AgendaController.js ------------------------- */
const db2 = require('../database');

module.exports = {
  listar(req, res) {
    db2.all('SELECT * FROM agenda', [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      res.json(rows);
    });
  },

  criar(req, res) {
    const { paciente_id, data, hora, procedimento } = req.body;
    db2.run(
      'INSERT INTO agenda (paciente_id, data, hora, procedimento) VALUES (?, ?, ?, ?)',
      [paciente_id, data, hora, procedimento],
      function (err) {
        if (err) return res.status(500).json({ erro: err.message });
        res.json({ id: this.lastID });
      }
    );
  },

  editar(req, res) {
    const { id } = req.params;
    const { paciente_id, data, hora, procedimento } = req.body;
    db2.run(
      'UPDATE agenda SET paciente_id=?, data=?, hora=?, procedimento=? WHERE id=?',
      [paciente_id, data, hora, procedimento, id],
      function (err) {
        if (err) return res.status(500).json({ erro: err.message });
        res.json({ alterado: true });
      }
    );
  },

  deletar(req, res) {
    const { id } = req.params;
    db2.run('DELETE FROM agenda WHERE id=?', [id], function (err) {
      if (err) return res.status(500).json({ erro: err.message });
      res.json({ deletado: true });
    });
  }
};

/* -------------------------- SQL para criar tabelas -------------------------- */
// Execute no SQLite antes do primeiro uso:
// CREATE TABLE pacientes (
//   id INTEGER PRIMARY KEY AUTOINCREMENT,
//   nome TEXT,
//   telefone TEXT,
//   endereco TEXT,
//   nascimento TEXT,
//   cpf TEXT
// );

// CREATE TABLE agenda (
//   id INTEGER PRIMARY KEY AUTOINCREMENT,
//   paciente_id INTEGER,
//   data TEXT,
//   hora TEXT,
//   procedimento TEXT
// );
