<template>
  <div class="container">
    <div class="card">

      <div class="topo">
        <div>
          <h1>📅 Agendar Consulta</h1>
          <p class="subtitulo">Preencha os dados abaixo</p>
        </div>
        <button class="btn-sair" @click="sair">Sair</button>
      </div>

      <div v-if="erro" class="alerta erro">⚠️ {{ erro }}</div>
      <div v-if="sucesso" class="alerta sucesso">✅ {{ sucesso }}</div>

      <div v-if="clima" class="clima-box">
        <span>🌤️</span>
        <span><strong>{{ clima.cidade }}:</strong> {{ clima.clima }} | {{ clima.temperatura }} — {{ clima.alerta }}</span>
      </div>

      <form @submit.prevent="agendar">
        <div class="linha-dupla">
          <div class="campo">
            <label>Data da consulta</label>
            <input v-model="data" type="date" required @change="buscarClima" />
          </div>
          <div class="campo">
            <label>Horário</label>
            <select v-model="horario" required>
              <option value="">Selecione</option>
              <option v-for="h in horarios" :key="h" :value="h">{{ h }}</option>
            </select>
          </div>
        </div>

        <div class="campo">
          <label>Descrição / Motivo</label>
          <textarea v-model="descricao" placeholder="Descreva o motivo da consulta" rows="3"></textarea>
        </div>

        <div class="campo">
          <label>CEP (opcional)</label>
          <div class="cep-linha">
            <input v-model="cep" type="text" placeholder="00000-000" maxlength="9" />
            <button type="button" class="btn-cep" @click="buscarCep">Buscar CEP</button>
          </div>
        </div>

        <div v-if="endereco" class="endereco-box">
          📍 {{ endereco.logradouro }}, {{ endereco.bairro }} — {{ endereco.cidade }}/{{ endereco.estado }}
        </div>

        <button type="submit" class="btn-primario">✅ Confirmar Agendamento</button>
      </form>

      <p class="link-rodape"><router-link to="/painel">← Voltar ao painel</router-link></p>
    </div>
  </div>
</template>

<script>
import api from '../services/api'

export default {
  name: 'Agendamento',
  data() {
    return {
      data: '',
      horario: '',
      descricao: '',
      cep: '',
      endereco: null,
      clima: null,
      erro: '',
      sucesso: '',
      horarios: ['08:00','09:00','10:00','11:00','13:00','14:00','15:00','16:00','17:00']
    }
  },
  methods: {
    async agendar() {
      try {
        this.erro = ''
        this.sucesso = ''
        await api.post('/consultas', {
          data: this.data,
          horario: this.horario,
          descricao: this.descricao
        })
        this.sucesso = 'Consulta agendada com sucesso!'
        this.data = ''
        this.horario = ''
        this.descricao = ''
        this.cep = ''
        this.endereco = null
        this.clima = null
      } catch (err) {
        this.erro = err.response?.data?.erro || 'Erro ao agendar consulta'
      }
    },

    async buscarCep() {
      try {
        this.endereco = null
        if (!this.cep) return
        const resposta = await api.get(`/cep/${this.cep.replace(/\D/g, '')}`)
        this.endereco = resposta.data
      } catch (err) {
        this.erro = 'CEP não encontrado'
      }
    },

    async buscarClima() {
      try {
        if (!this.data) return
        const resposta = await api.get('/clima')
        this.clima = resposta.data
      } catch (err) {
        this.clima = null
      }
    },

    sair() {
      localStorage.removeItem('token')
      this.$router.push('/login')
    }
  }
}
</script>

<style scoped>
.container {
  display: flex;
  justify-content: center;
  padding: 2rem;
  background: #f0f4f8;
  min-height: 100vh;
}
.card {
  background: white;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  width: 100%;
  max-width: 560px;
  height: fit-content;
}
.topo {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.5rem;
}
h1 { font-size: 1.5rem; color: #1a73e8; margin: 0; }
.subtitulo { color: #888; font-size: 0.85rem; margin-top: 0.2rem; }
.campo { margin-bottom: 1.2rem; }
.linha-dupla { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
label { display: block; font-size: 0.85rem; font-weight: 600; color: #555; margin-bottom: 0.4rem; }
input, select, textarea {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  font-family: inherit;
  transition: border-color 0.2s;
}
input:focus, select:focus, textarea:focus { outline: none; border-color: #1a73e8; }
.cep-linha { display: flex; gap: 0.5rem; }
.cep-linha input { flex: 1; }
.btn-cep {
  padding: 0.75rem 1rem;
  background: #546e7a;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  white-space: nowrap;
  font-size: 0.9rem;
}
.btn-cep:hover { background: #37474f; }
.btn-primario {
  width: 100%;
  padding: 0.85rem;
  background: linear-gradient(135deg, #1a73e8, #0d47a1);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;
  margin-top: 0.5rem;
}
.btn-primario:hover { opacity: 0.9; }
.btn-sair { padding: 0.5rem 1rem; background: #e53935; color: white; border: none; border-radius: 8px; cursor: pointer; }
.btn-sair:hover { background: #c62828; }
.alerta { padding: 0.75rem 1rem; border-radius: 8px; margin-bottom: 1rem; font-size: 0.9rem; }
.erro { background: #fdecea; color: #c62828; border-left: 4px solid #c62828; }
.sucesso { background: #e8f5e9; color: #2e7d32; border-left: 4px solid #2e7d32; }
.clima-box { background: #e3f2fd; color: #1565c0; padding: 0.75rem 1rem; border-radius: 8px; margin-bottom: 1.2rem; display: flex; gap: 0.5rem; font-size: 0.9rem; }
.endereco-box { background: #fff8e1; color: #f57f17; padding: 0.75rem 1rem; border-radius: 8px; margin-bottom: 1rem; font-size: 0.9rem; }
.link-rodape { text-align: center; margin-top: 1.2rem; font-size: 0.9rem; }
</style>
