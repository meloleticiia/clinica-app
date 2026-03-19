const axios = require("axios")

const LAT = -22.9068
const LON = -43.1729

exports.verificarClima = async (req, res) => {
  try {
    const dataSolicitada = req.query.data

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_sum&current_weather=true&timezone=America%2FSao_Paulo`

    const response = await axios.get(url, { timeout: 8000 })
    const dados = response.data

    const codigosChuva = [51,53,55,61,63,65,71,73,75,80,81,82,95,96,99]

    const descricaoClima = (code) => {
      if (code === 0) return "Ceu limpo"
      if (code <= 3) return "Parcialmente nublado"
      if (code <= 48) return "Nevoeiro"
      if (code <= 55) return "Chuvisco"
      if (code <= 65) return "Chuva"
      if (code <= 77) return "Neve"
      if (code <= 82) return "Pancadas de chuva"
      if (code <= 99) return "Tempestade"
      return "Condicao desconhecida"
    }

    if (dataSolicitada && dados.daily) {
      const datas = dados.daily.time
      const idx = datas.indexOf(dataSolicitada)

      if (idx !== -1) {
        const code = dados.daily.weathercode[idx]
        const tempMin = dados.daily.temperature_2m_min[idx]
        const tempMax = dados.daily.temperature_2m_max[idx]
        const chuva = dados.daily.precipitation_sum[idx]
        const vaiChover = codigosChuva.includes(code) || chuva > 0

        return res.json({
          cidade: "Rio de Janeiro",
          clima: descricaoClima(code),
          temperatura: `${tempMin}°C - ${tempMax}°C`,
          alerta: vaiChover ? "Levar guarda-chuva!" : "Tempo ok",
          chuva: vaiChover,
          previsao: true,
          disponivel: true
        })
      }

      return res.json({
        cidade: "Rio de Janeiro",
        clima: "Previsao indisponivel para esta data",
        temperatura: "--",
        alerta: "Data fora do alcance (max. 7 dias)",
        chuva: false,
        previsao: false,
        disponivel: true
      })
    }

    const current = dados.current_weather
    const code = current.weathercode
    const temp = current.temperature
    const vaiChover = codigosChuva.includes(code)

    res.json({
      cidade: "Rio de Janeiro",
      clima: descricaoClima(code),
      temperatura: `${temp}°C`,
      alerta: vaiChover ? "Levar guarda-chuva!" : "Tempo ok",
      chuva: vaiChover,
      disponivel: true
    })

  } catch (erro) {
    console.log("ERRO CLIMA:", erro.message)
    res.json({
      cidade: "Rio de Janeiro",
      clima: "Indisponivel",
      temperatura: "--",
      alerta: "",
      chuva: false,
      disponivel: false
    })
  }
}