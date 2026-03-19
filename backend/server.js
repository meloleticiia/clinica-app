require("dotenv").config()

const express = require("express")
const cors = require("cors")
const conectarBanco = require("./config/database")

const authRoutes = require("./routes/authRoutes")
const consultaRoutes = require("./routes/consultaRoutes")
const climaRoutes = require("./routes/climaRoutes")
const cepRoutes = require("./routes/cepRoutes")
const userRoutes = require("./routes/userRoutes")

const app = express()

app.use(cors())
app.use(express.json())

conectarBanco()

app.get("/", (req, res) => {
  res.send("API da clínica funcionando")
})

app.use("/auth", authRoutes)
app.use("/consultas", consultaRoutes)
app.use("/clima", climaRoutes)
app.use("/cep", cepRoutes)
app.use("/usuario", userRoutes)

app.listen(process.env.PORT, () => {
  console.log(`Servidor rodando na porta ${process.env.PORT}`)
})