const mongoose = require("mongoose")

async function conectarBanco() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log("Conectado ao banco com sucesso")
  } catch (erro) {
    console.log("Erro ao conectar no banco", erro)
  }
}

module.exports = conectarBanco