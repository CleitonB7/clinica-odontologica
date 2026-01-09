const express = require("express");
const cors = require("cors");
const app = express();

const pacientesRoutes = require("./routes/pacientes");
const agendaRoutes = require("./routes/agenda");

app.use(cors());
app.use(express.json());

// 🔹 Rota raiz (corrige o "Cannot GET /")
app.get("/", (req, res) => {
  res.send("Servidor da Clínica Odontológica está funcionando 🚀");
});

// 🔹 Rotas da API
app.use("/api/pacientes", pacientesRoutes);
app.use("/api/agenda", agendaRoutes);

// 🔹 Inicialização do servidor
app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});
