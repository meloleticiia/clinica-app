const mongoose = require("mongoose")

const ConsultaSchema = new mongoose.Schema({
  pacienteId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Usuario"
  },
  data: String,
  horario: String,
  descricao: String
})

module.exports = mongoose.model("Consulta", ConsultaSchema)