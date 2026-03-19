const express = require("express")
const router = express.Router()
const verificarToken = require("../middleware/auth")
const { agendarConsulta, listarConsultas, atualizarConsulta, deletarConsulta } = require("../controllers/consultaController")

router.post("/", verificarToken, agendarConsulta)
router.get("/", verificarToken, listarConsultas)
router.put("/:id", verificarToken, atualizarConsulta)
router.delete("/:id", verificarToken, deletarConsulta)

module.exports = router