const express = require("express");
const router = express.Router();
const controller = require("../controllers/pacientesController");

router.get("/", controller.listar);
router.post("/", controller.criar);
router.put("/:id", controller.editar);
router.delete("/:id", controller.deletar);

module.exports = router;
 
