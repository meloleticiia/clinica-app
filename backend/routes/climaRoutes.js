const express = require("express")
const router = express.Router()

const { verificarClima } = require("../controllers/climaController")

router.get("/", verificarClima)

module.exports = router