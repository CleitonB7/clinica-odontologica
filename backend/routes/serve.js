const express = require("express");
const router = express.Router();
const controller = require("../controllers/pacientesController");

router.get("/", controller.listar);
router.post("/", controller.criar);
router.put("/:id", controller.editar);
router.delete("/:id", controller.deletar);

module.exports = router;
 
const express = require("express");
const cors = require("cors");
const app = express();
const port = 3000;

const pacientesRouter = require("./routes/pacientes");
const agendaRouter = require("./routes/agenda");

app.use(cors());
app.use(express.json());
app.use("/pacientes", pacientesRouter);
app.use("/agenda", agendaRouter);

app.listen(port, () => console.log(`Servidor rodando em http://localhost:${port}`));
