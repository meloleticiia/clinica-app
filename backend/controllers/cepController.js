const axios = require("axios")

exports.buscarCep = async (req, res) => {
  try {
    const { cep } = req.params

    const cepLimpo = cep.replace(/\D/g, "")

    if (cepLimpo.length !== 8) {
      return res.status(400).json({ erro: "CEP inválido" })
    }

    const response = await axios.get(`https://viacep.com.br/ws/${cepLimpo}/json/`)

    if (response.data.erro) {
      return res.status(404).json({ erro: "CEP não encontrado" })
    }

    res.json({
      cep: response.data.cep,
      logradouro: response.data.logradouro,
      bairro: response.data.bairro,
      cidade: response.data.localidade,
      estado: response.data.uf
    })

  } catch (erro) {
    console.log("ERRO CEP:", erro.message)
    res.status(500).json({ erro: "Erro ao buscar CEP" })
  }
}
