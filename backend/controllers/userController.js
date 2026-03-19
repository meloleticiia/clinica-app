const Usuario = require("../models/Usuario")

exports.perfil = async (req, res) => {
  try {
    const usuario = await Usuario
      .findById(req.usuarioId)
      .select("-senha")

    res.json({
      mensagem: "Acesso permitido",
      usuario
    })

  } catch (erro) {
    res.status(500).json({ erro: "Erro ao buscar perfil" })
  }
}