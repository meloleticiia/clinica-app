const Usuario = require("../models/Usuario")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

// CADASTRO
exports.cadastro = async (req, res) => {
  try {
    const { nome, email, senha, tipoUsuario } = req.body

    const senhaCriptografada = await bcrypt.hash(senha, 10)

    const novoUsuario = new Usuario({
      nome,
      email,
      senha: senhaCriptografada,
      tipoUsuario
    })

    await novoUsuario.save()

    res.json({
      mensagem: "Usuário salvo com sucesso",
      usuario: novoUsuario
    })

  } catch (erro) {
    res.status(500).json({ erro: "Erro ao cadastrar usuário" })
  }
}

// LOGIN
exports.login = async (req, res) => {
  try {
    const { email, senha } = req.body

    const usuario = await Usuario.findOne({ email })

    if (!usuario) {
      return res.status(404).json({ erro: "Usuário não encontrado" })
    }

    const senhaValida = await bcrypt.compare(senha, usuario.senha)

    if (!senhaValida) {
      return res.status(401).json({ erro: "Senha inválida" })
    }

    const token = jwt.sign(
      { id: usuario._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    )

    res.json({
      mensagem: "Login realizado com sucesso",
      token
    })

  } catch (erro) {
    res.status(500).json({ erro: "Erro no login" })
  }
}