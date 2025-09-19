const express = require("express");
const router = express.Router();

const ProdutosController = require("../controllers/produtos.controller");

router.get("/produtos/:id", ProdutosController.buscar);
router.put("/produtos/:id", ProdutosController.atualizar);
router.delete("/produto/:id", ProdutosController.apagar);

module.exports = router;