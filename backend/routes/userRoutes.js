const express = require("express")
const router = express.Router()

const verificarToken = require("../middleware/auth")
const { perfil } = require("../controllers/userController")

router.get("/perfil", verificarToken, perfil)

module.exports = router