const Consulta = require("../models/Consulta")
const Usuario = require("../models/Usuario")

// AGENDAR CONSULTA
exports.agendarConsulta = async (req, res) => {
  try {
    const { data, horario, descricao } = req.body

    // Verifica se já existe consulta nesse horário
    const consultaExistente = await Consulta.findOne({ data, horario })
    if (consultaExistente) {
      return res.status(400).json({ erro: "Já existe uma consulta nesse horário" })
    }

    const novaConsulta = new Consulta({
      pacienteId: req.usuarioId,
      data,
      horario,
      descricao
    })

    await novaConsulta.save()

    res.json({ mensagem: "Consulta agendada com sucesso", consulta: novaConsulta })

  } catch (erro) {
    console.log(erro)
    res.status(500).json({ erro: "Erro ao agendar consulta" })
  }
}

// LISTAR CONSULTAS
exports.listarConsultas = async (req, res) => {
  try {
    const usuarioId = req.usuarioId

    const usuario = await Usuario.findById(usuarioId)
    if (!usuario) return res.status(404).json({ erro: "Usuário não encontrado" })

    const tipoUsuario = usuario.tipoUsuario

    let query = {}
    if (tipoUsuario === "paciente") {
      query = { pacienteId: usuarioId }
    }

    const consultas = await Consulta.find(query)

    const resultado = consultas.map(c => {
      if (tipoUsuario === "paciente") {
        return {
          _id: c._id,
          data: c.data,
          horario: c.horario,
          descricao: c.descricao,
          medico: c.medico || null
        }
      }
      return c
    })

    res.json({ consultas: resultado })

  } catch (erro) {
    console.log(erro)
    res.status(500).json({ erro: "Erro ao listar consultas" })
  }
}

// ATUALIZAR CONSULTA
exports.atualizarConsulta = async (req, res) => {
  try {
    const consultaId = req.params.id
    const usuarioId = req.usuarioId

    const consulta = await Consulta.findById(consultaId)
    if (!consulta) return res.status(404).json({ erro: "Consulta não encontrada" })

    const usuario = await Usuario.findById(usuarioId)
    if (!usuario) return res.status(404).json({ erro: "Usuário não encontrado" })

    const tipoUsuario = usuario.tipoUsuario

    // AUTORIZAÇÃO
    if (tipoUsuario === "paciente" && consulta.pacienteId.toString() !== usuarioId) {
      return res.status(403).json({ erro: "Não autorizado a alterar esta consulta" })
    }

    // CONFLITO DE HORÁRIO
    if (req.body.data && req.body.horario) {
      const conflito = await Consulta.findOne({
        _id: { $ne: consultaId },
        data: req.body.data,
        horario: req.body.horario
      })
      if (conflito) {
        return res.status(400).json({ erro: "Já existe uma consulta nesse horário" })
      }
    }

    // Atualiza campos permitidos
    consulta.data = req.body.data || consulta.data
    consulta.horario = req.body.horario || consulta.horario
    consulta.descricao = req.body.descricao || consulta.descricao
    consulta.medico = req.body.medico || consulta.medico

    await consulta.save()

    res.json({ mensagem: "Consulta atualizada", consulta })

  } catch (erro) {
    console.log(erro)
    res.status(500).json({ erro: "Erro ao atualizar consulta" })
  }
}

// DELETAR CONSULTA
exports.deletarConsulta = async (req, res) => {
  try {
    const consultaId = req.params.id
    const usuarioId = req.usuarioId

    const consulta = await Consulta.findById(consultaId)
    if (!consulta) return res.status(404).json({ erro: "Consulta não encontrada" })

    const usuario = await Usuario.findById(usuarioId)
    if (!usuario) return res.status(404).json({ erro: "Usuário não encontrado" })

    // Paciente só pode cancelar a própria consulta
    if (usuario.tipoUsuario === "paciente" && consulta.pacienteId.toString() !== usuarioId) {
      return res.status(403).json({ erro: "Não autorizado a cancelar esta consulta" })
    }

    await Consulta.findByIdAndDelete(consultaId)

    res.json({ mensagem: "Consulta cancelada com sucesso" })

  } catch (erro) {
    console.log(erro)
    res.status(500).json({ erro: "Erro ao cancelar consulta" })
  }
}
// DELETAR CONSULTA
exports.deletarConsulta = async (req, res) => {
  try {
    const consultaId = req.params.id
    const usuarioId = req.usuarioId

    const consulta = await Consulta.findById(consultaId)
    if (!consulta) return res.status(404).json({ erro: "Consulta não encontrada" })

    const usuario = await Usuario.findById(usuarioId)
    if (!usuario) return res.status(404).json({ erro: "Usuário não encontrado" })

    const tipoUsuario = usuario.tipoUsuario

    // AUTORIZAÇÃO
    if (tipoUsuario === "paciente" && consulta.pacienteId.toString() !== usuarioId) {
      return res.status(403).json({ erro: "Não autorizado a deletar esta consulta" })
    }

    await consulta.deleteOne()

    res.json({ mensagem: "Consulta deletada com sucesso" })

  } catch (erro) {
    console.log(erro)
    res.status(500).json({ erro: "Erro ao deletar consulta" })
  }
}