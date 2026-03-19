<template>
  <div class="sistema">

    <aside class="sidebar">
      <div class="sidebar-marca">
        <Hospital :size="22" color="white" />
        <strong>Clínica App</strong>
      </div>
      <nav class="sidebar-nav">
        <a class="nav-item ativo"><ClipboardList :size="16" /> Consultas</a>
        <router-link to="/agendamento" class="nav-item"><CalendarPlus :size="16" /> Novo Agendamento</router-link>
      </nav>
      <div class="sidebar-usuario">
        <div class="usuario-avatar">{{ iniciais }}</div>
        <div>
          <p class="usuario-nome">{{ nomeUsuario }}</p>
          <p class="usuario-tipo">{{ tipoUsuario }}</p>
        </div>
        <button class="btn-sair" @click="sair" title="Sair"><LogOut :size="16" /></button>
      </div>
    </aside>

    <main class="conteudo">

      <div class="header">
        <div>
          <h1>Painel Administrativo</h1>
          <p>Gerencie todos os agendamentos da clínica</p>
        </div>
        <button class="btn-novo" @click="abrirModal"><Plus :size="16" /> Nova Consulta</button>
      </div>

      <div class="clima-card" v-if="clima.temperatura && clima.disponivel !== false">
        <Thermometer :size="28" color="#1a73e8" />
        <div>
          <p class="clima-titulo">Clima hoje — {{ clima.cidade }}</p>
          <p class="clima-desc">{{ clima.clima }} · {{ clima.temperatura }}<span v-if="clima.alerta"> · {{ clima.alerta }}</span></p>
        </div>
        <span v-if="clima.chuva" class="badge-chuva"><Umbrella :size="14" /> Chuva hoje</span>
      </div>

      <div v-if="erro" class="alerta erro"><TriangleAlert :size="15" /> {{ erro }}</div>
      <div v-if="sucesso" class="alerta sucesso"><CircleCheck :size="15" /> {{ sucesso }}</div>

      <div class="tabela-box">
        <div class="tabela-header">
          <span>Data</span>
          <span>Horário</span>
          <span>Descrição</span>
          <span>Ações</span>
        </div>

        <div v-if="consultas.length === 0" class="vazio">
          <Inbox :size="32" color="#94a3b8" />
          <p>Nenhuma consulta agendada ainda. Clique em <strong>+ Nova Consulta</strong> para começar.</p>
        </div>

        <div class="tabela-linha" v-for="c in consultas" :key="c._id">
          <span><strong>{{ c.data }}</strong></span>
          <span class="badge-horario">{{ c.horario }}</span>
          <span class="desc-texto">{{ c.descricao || '—' }}</span>
          <span class="acoes-linha">
            <button class="btn-editar" @click="abrirEdicao(c)"><Pencil :size="14" /> Editar</button>
            <button class="btn-deletar" @click="deletar(c._id)"><Trash2 :size="14" /> Excluir</button>
          </span>
        </div>
      </div>

    </main>

    <!-- MODAL -->
    <div class="modal-fundo" v-if="modalAberto" @click.self="fecharModal">
      <div class="modal">
        <div class="modal-header">
          <h3>
            <component :is="editando ? 'Pencil' : 'CalendarPlus'" :size="18" />
            {{ editando ? 'Editar Consulta' : 'Nova Consulta' }}
          </h3>
          <button class="modal-fechar" @click="fecharModal"><X :size="18" /></button>
        </div>

        <div class="linha-dupla">
          <div class="campo">
            <label>Data *</label>
            <input v-model="form.data" type="date" @change="buscarClimaData" />
          </div>
          <div class="campo">
            <label>Horário *</label>
            <input v-model="form.horario" type="time" />
          </div>
        </div>

        <!-- Previsão do clima para o dia da consulta -->
        <div class="clima-previsao" v-if="climaConsulta.temperatura">
          <CloudSun :size="18" color="#1a73e8" />
          <div>
            <span class="clima-previsao-titulo">Previsão para {{ form.data }}</span>
            <span class="clima-previsao-desc">{{ climaConsulta.clima }} · {{ climaConsulta.temperatura }}</span>
          </div>
          <span v-if="climaConsulta.chuva" class="badge-chuva"><Umbrella :size="12" /> Chuva esperada</span>
        </div>

        <div class="campo">
          <label>CEP (opcional)</label>
          <div class="input-icon">
            <MapPin :size="15" class="icone-input" />
            <input v-model="form.cep" type="text" placeholder="Ex: 01310100" @blur="buscarCep" maxlength="8" style="padding-left:2.2rem" />
          </div>
          <small v-if="form.endereco" class="endereco-info"><MapPin :size="12" /> {{ form.endereco }}</small>
        </div>

        <div class="campo">
          <label>Descrição / Motivo *</label>
          <input v-model="form.descricao" type="text" placeholder="Ex: Consulta de rotina" />
        </div>

        <div class="modal-botoes">
          <button class="btn-cancelar" @click="fecharModal">Cancelar</button>
          <button class="btn-salvar" @click="salvar" :disabled="carregando">
            {{ carregando ? 'Salvando...' : 'Salvar consulta' }}
          </button>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
import api from '../services/api'
import {
  Hospital, ClipboardList, CalendarPlus, LogOut,
  Thermometer, Pencil, Trash2, Plus, X,
  Inbox, TriangleAlert, CircleCheck,
  MapPin, CloudSun, Umbrella
} from 'lucide-vue-next'

export default {
  name: 'Painel',
  components: {
    Hospital, ClipboardList, CalendarPlus, LogOut,
    Thermometer, Pencil, Trash2, Plus, X,
    Inbox, TriangleAlert, CircleCheck,
    MapPin, CloudSun, Umbrella
  },
  data() {
    return {
      consultas: [],
      clima: {},
      climaConsulta: {},
      nomeUsuario: '',
      tipoUsuario: '',
      modalAberto: false,
      editando: false,
      consultaEditandoId: null,
      form: {
        data: '',
        horario: '',
        cep: '',
        endereco: '',
        descricao: ''
      },
      erro: '',
      sucesso: '',
      carregando: false
    }
  },
  computed: {
    iniciais() {
      return this.nomeUsuario
        .split(' ')
        .map(n => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase() || 'U'
    }
  },
  mounted() {
    this.carregarPerfil()
    this.carregarConsultas()
    this.carregarClima()
  },
  methods: {
    async carregarPerfil() {
      try {
        const res = await api.get('/usuario/perfil')
        this.nomeUsuario = res.data.usuario.nome
        this.tipoUsuario = res.data.usuario.tipoUsuario
      } catch (err) {
        this.$router.push('/login')
      }
    },
    async carregarConsultas() {
      try {
        const res = await api.get('/consultas')
        this.consultas = res.data.consultas
      } catch (err) {
        this.erro = 'Erro ao carregar consultas'
      }
    },
    async carregarClima() {
      try {
        const res = await api.get('/clima')
        this.clima = res.data
      } catch (err) {
        console.log('Clima indisponível')
      }
    },
    async buscarClimaData() {
      if (!this.form.data) return
      this.climaConsulta = {}
      try {
        const res = await api.get(`/clima?data=${this.form.data}`)
        this.climaConsulta = res.data
      } catch (err) {
        console.log('Previsão indisponível para esta data')
      }
    },
    async buscarCep() {
      if (this.form.cep.length !== 8) return
      try {
        const res = await api.get(`/cep/${this.form.cep}`)
        const d = res.data
        this.form.endereco = `${d.logradouro}, ${d.bairro} - ${d.cidade}/${d.estado}`
      } catch (err) {
        this.form.endereco = 'CEP não encontrado'
      }
    },
    abrirModal() {
      this.editando = false
      this.consultaEditandoId = null
      this.form = { data: '', horario: '', cep: '', endereco: '', descricao: '' }
      this.climaConsulta = {}
      this.erro = ''
      this.sucesso = ''
      this.modalAberto = true
    },
    abrirEdicao(consulta) {
      this.editando = true
      this.consultaEditandoId = consulta._id
      this.form = {
        data: consulta.data,
        horario: consulta.horario,
        cep: '',
        endereco: '',
        descricao: consulta.descricao
      }
      this.climaConsulta = {}
      this.erro = ''
      this.sucesso = ''
      this.modalAberto = true
    },
    fecharModal() {
      this.modalAberto = false
      this.climaConsulta = {}
    },
    async salvar() {
      if (!this.form.data || !this.form.horario || !this.form.descricao) {
        this.erro = 'Preencha todos os campos obrigatórios'
        return
      }
      this.carregando = true
      this.erro = ''
      try {
        if (this.editando) {
          await api.put(`/consultas/${this.consultaEditandoId}`, this.form)
          this.sucesso = 'Consulta atualizada com sucesso!'
        } else {
          await api.post('/consultas', this.form)
          this.sucesso = 'Consulta agendada com sucesso!'
        }
        this.fecharModal()
        this.carregarConsultas()
      } catch (err) {
        this.erro = err.response?.data?.erro || 'Erro ao salvar consulta'
      } finally {
        this.carregando = false
      }
    },
    async deletar(id) {
      if (!confirm('Deseja excluir esta consulta?')) return
      try {
        await api.delete(`/consultas/${id}`)
        this.sucesso = 'Consulta excluída!'
        this.carregarConsultas()
      } catch (err) {
        this.erro = 'Erro ao excluir consulta'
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
* { box-sizing: border-box; margin: 0; padding: 0; }

.sistema {
  display: flex;
  min-height: 100vh;
  font-family: 'Segoe UI', sans-serif;
  background: #f1f5f9;
}

.sidebar {
  width: 240px;
  background: #0f172a;
  color: white;
  display: flex;
  flex-direction: column;
  padding: 1.5rem 0;
  flex-shrink: 0;
}
.sidebar-marca {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0 1.5rem 1.5rem;
  border-bottom: 1px solid rgba(255,255,255,0.08);
  font-size: 1.1rem;
}
.sidebar-nav {
  flex: 1;
  padding: 1.5rem 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
.nav-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  color: rgba(255,255,255,0.65);
  text-decoration: none;
  font-size: 0.9rem;
  border-radius: 0;
  transition: background 0.15s, color 0.15s;
  cursor: pointer;
}
.nav-item:hover { background: rgba(255,255,255,0.07); color: white; }
.nav-item.ativo { background: #1a73e8; color: white; }

.sidebar-usuario {
  padding: 1rem 1.5rem;
  border-top: 1px solid rgba(255,255,255,0.08);
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.usuario-avatar {
  width: 36px; height: 36px;
  border-radius: 50%;
  background: #1a73e8;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 0.85rem;
  flex-shrink: 0;
}
.usuario-nome { font-size: 0.82rem; font-weight: 600; margin-bottom: 0.1rem; }
.usuario-tipo { font-size: 0.72rem; color: rgba(255,255,255,0.5); text-transform: capitalize; }
.btn-sair {
  margin-left: auto;
  background: transparent;
  border: none;
  color: rgba(255,255,255,0.5);
  cursor: pointer;
  font-size: 1rem;
  padding: 0.25rem;
}
.btn-sair:hover { color: white; }

.conteudo {
  flex: 1;
  padding: 2rem 2.5rem;
  overflow-y: auto;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  gap: 1rem;
}
.header h1 { font-size: 1.5rem; color: #0f172a; margin-bottom: 0.2rem; }
.header p { color: #64748b; font-size: 0.88rem; }

.btn-novo {
  background: #1a73e8;
  color: white;
  border: none;
  padding: 0.7rem 1.4rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.92rem;
  font-weight: 600;
  white-space: nowrap;
  transition: background 0.2s;
  display: flex;
  align-items: center;
  gap: 0.4rem;
}
.btn-novo:hover { background: #1557b0; }

.clima-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-left: 4px solid #1a73e8;
  border-radius: 10px;
  padding: 1rem 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
}
.clima-titulo { font-weight: 600; color: #0f172a; font-size: 0.9rem; margin-bottom: 0.2rem; }
.clima-desc { color: #475569; font-size: 0.85rem; }

.alerta {
  padding: 0.75rem 1rem;
  border-radius: 8px;
  margin-bottom: 1rem;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.4rem;
}
.erro { background: #fef2f2; color: #dc2626; border: 1px solid #fecaca; }
.sucesso { background: #f0fdf4; color: #166534; border: 1px solid #bbf7d0; }

.tabela-box {
  background: white;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  overflow: hidden;
}
.tabela-header {
  display: grid;
  grid-template-columns: 140px 100px 1fr 200px;
  padding: 0.85rem 1.5rem;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  font-size: 0.78rem;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  gap: 1rem;
}
.tabela-linha {
  display: grid;
  grid-template-columns: 140px 100px 1fr 200px;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #f1f5f9;
  align-items: center;
  font-size: 0.9rem;
  transition: background 0.15s;
  gap: 1rem;
}
.tabela-linha:last-child { border-bottom: none; }
.tabela-linha:hover { background: #f8fafc; }
.badge-horario {
  background: #eff6ff;
  color: #1d4ed8;
  padding: 0.25rem 0.65rem;
  border-radius: 20px;
  font-size: 0.82rem;
  font-weight: 600;
  display: inline-block;
}
.desc-texto { color: #475569; font-size: 0.88rem; }
.acoes-linha { display: flex; gap: 0.5rem; }
.btn-editar {
  background: #fff7ed; color: #c2410c;
  border: 1px solid #fed7aa;
  padding: 0.35rem 0.75rem;
  border-radius: 6px; cursor: pointer; font-size: 0.82rem;
  display: flex; align-items: center; gap: 0.3rem;
}
.btn-editar:hover { background: #ffedd5; }
.btn-deletar {
  background: #fef2f2; color: #dc2626;
  border: 1px solid #fecaca;
  padding: 0.35rem 0.75rem;
  border-radius: 6px; cursor: pointer; font-size: 0.82rem;
  display: flex; align-items: center; gap: 0.3rem;
}
.btn-deletar:hover { background: #fee2e2; }
.vazio {
  padding: 3rem 1.5rem;
  text-align: center;
  color: #94a3b8;
  font-size: 0.9rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}

.modal-fundo {
  position: fixed; top: 0; left: 0;
  width: 100%; height: 100%;
  background: rgba(0,0,0,0.4);
  display: flex; justify-content: center; align-items: center;
  z-index: 100; padding: 1rem;
}
.modal {
  background: white;
  padding: 2rem;
  border-radius: 14px;
  width: 100%; max-width: 500px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.15);
}
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}
.modal-header h3 {
  color: #0f172a;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.modal-fechar {
  background: none; border: none;
  color: #94a3b8; cursor: pointer;
  display: flex; align-items: center;
}
.modal-fechar:hover { color: #475569; }

.clima-previsao {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  border-radius: 8px;
  padding: 0.65rem 1rem;
  margin-bottom: 1rem;
  font-size: 0.85rem;
}
.clima-previsao-titulo { display: block; font-weight: 600; color: #1e40af; font-size: 0.8rem; }
.clima-previsao-desc { display: block; color: #1d4ed8; }
.badge-chuva {
  margin-left: auto;
  background: #dbeafe;
  color: #1e40af;
  border-radius: 20px;
  padding: 0.2rem 0.6rem;
  font-size: 0.75rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  white-space: nowrap;
}

.input-icon {
  position: relative;
  display: flex;
  align-items: center;
}
.icone-input {
  position: absolute;
  left: 0.6rem;
  color: #94a3b8;
  pointer-events: none;
}

.endereco-info {
  color: #1a73e8;
  font-size: 0.78rem;
  margin-top: 0.3rem;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}
.campo { margin-bottom: 1.1rem; }
.linha-dupla { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
label { display: block; font-size: 0.82rem; font-weight: 600; color: #374151; margin-bottom: 0.4rem; }
input {
  width: 100%;
  padding: 0.72rem 0.9rem;
  border: 1.5px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.95rem;
  transition: border-color 0.2s;
  font-family: inherit;
  background: #fafafa;
}
input:focus { outline: none; border-color: #1a73e8; background: white; }
.modal-botoes { display: flex; gap: 0.75rem; margin-top: 1.5rem; }
.btn-cancelar {
  flex: 1; padding: 0.75rem;
  background: #f1f5f9; border: 1px solid #e2e8f0;
  border-radius: 8px; cursor: pointer; font-size: 0.92rem; color: #475569;
}
.btn-cancelar:hover { background: #e2e8f0; }
.btn-salvar {
  flex: 2; padding: 0.75rem;
  background: #1a73e8; color: white; border: none;
  border-radius: 8px; cursor: pointer;
  font-size: 0.92rem; font-weight: 600;
}
.btn-salvar:hover:not(:disabled) { background: #1557b0; }
.btn-salvar:disabled { background: #93c5fd; cursor: not-allowed; }

@media (max-width: 900px) {
  .tabela-header, .tabela-linha {
    grid-template-columns: 120px 90px 1fr 160px;
  }
}
@media (max-width: 768px) {
  .sistema { flex-direction: column; }
  .sidebar { width: 100%; flex-direction: row; flex-wrap: wrap; padding: 1rem; }
  .sidebar-nav { flex-direction: row; padding: 0; flex: none; }
  .sidebar-usuario { border-top: none; padding: 0; }
  .conteudo { padding: 1.5rem 1rem; }
  .tabela-header { display: none; }
  .tabela-linha { grid-template-columns: 1fr; gap: 0.5rem; }
  .linha-dupla { grid-template-columns: 1fr; }
}

@media (max-width: 500px) {
  .conteudo { padding: 1rem; }
  .linha-dupla { grid-template-columns: 1fr; }
  .modal { padding: 1.5rem; }
}
</style>