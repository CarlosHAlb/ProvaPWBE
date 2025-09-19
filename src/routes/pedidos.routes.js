const express = require("express");
const router = express.Router();

const PedidosController = require("../controllers/pedidos.controller");

router.get("/pedidos", PedidosController.listar);
router.post("/pedidos", PedidosController.cadastrar);
router.put("/pedidos/:id", PedidosController.alterar);

module.exports = router;