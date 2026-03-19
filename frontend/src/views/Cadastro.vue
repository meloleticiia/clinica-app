<template>
  <div class="pagina">

    <div class="lateral">
      <div class="lateral-conteudo">
        <div class="marca">
          <Hospital :size="40" color="white" />
        </div>
        <h1>Clínica App</h1>
        <p class="desc">Crie sua conta e comece a gerenciar suas consultas de forma simples e segura.</p>

        <div class="info-box">
          <p><UserRound :size="16" /> Para <strong>Pacientes</strong></p>
          <p class="info-sub">Agende e acompanhe suas consultas</p>
        </div>
        <div class="info-box">
          <p><FolderOpen :size="16" /> Para <strong>Secretários</strong></p>
          <p class="info-sub">Gerencie todos os atendimentos da clínica</p>
        </div>
        <div class="info-box">
          <p><ShieldCheck :size="16" /> <strong>Seguro e confiável</strong></p>
          <p class="info-sub">Autenticação com JWT e dados criptografados</p>
        </div>
      </div>
    </div>

    <div class="formulario">
      <div class="form-box">
        <h2>Criar nova conta</h2>
        <p class="subtitulo">Preencha os dados abaixo para se cadastrar no sistema</p>

        <div v-if="erro" class="alerta erro"><TriangleAlert :size="16" /> {{ erro }}</div>
        <div v-if="sucesso" class="alerta sucesso"><CircleCheck :size="16" /> {{ sucesso }}</div>

        <div class="linha-dupla">
          <div class="campo">
            <label>Nome completo</label>
            <div class="input-icon">
              <UserRound :size="16" class="icone-input" />
              <input v-model="nome" type="text" placeholder="Ex: Maria Silva" />
            </div>
          </div>
          <div class="campo">
            <label>Tipo de usuário</label>
            <select v-model="tipoUsuario">
              <option value="paciente">Paciente</option>
              <option value="secretario">Secretário</option>
            </select>
          </div>
        </div>

        <div class="campo">
          <label>E-mail</label>
          <div class="input-icon">
            <Mail :size="16" class="icone-input" />
            <input v-model="email" type="email" placeholder="seu@email.com" />
          </div>
        </div>

        <div class="campo">
          <label>Senha</label>
          <div class="input-icon">
            <Lock :size="16" class="icone-input" />
            <input v-model="senha" type="password" placeholder="Mínimo 6 caracteres" />
          </div>
        </div>

        <button @click="cadastrar" :disabled="carregando" class="btn-cadastrar">
          {{ carregando ? 'Cadastrando...' : 'Criar conta' }} <UserPlus v-if="!carregando" :size="16" />
        </button>

        <p class="rodape">Já tem conta? <router-link to="/login">Fazer login</router-link></p>
      </div>
    </div>

  </div>
</template>

<script>
import api from '../services/api'
import { Hospital, UserRound, FolderOpen, ShieldCheck, Mail, Lock, UserPlus, TriangleAlert, CircleCheck } from 'lucide-vue-next'

export default {
  name: 'Cadastro',
  components: { Hospital, UserRound, FolderOpen, ShieldCheck, Mail, Lock, UserPlus, TriangleAlert, CircleCheck },
  data() {
    return {
      nome: '',
      email: '',
      senha: '',
      tipoUsuario: 'paciente',
      erro: '',
      sucesso: '',
      carregando: false
    }
  },
  methods: {
    async cadastrar() {
      this.erro = ''
      this.sucesso = ''

      if (!this.nome || !this.email || !this.senha) {
        this.erro = 'Preencha todos os campos'
        return
      }

      this.carregando = true
      try {
        await api.post('/auth/cadastro', {
          nome: this.nome,
          email: this.email,
          senha: this.senha,
          tipoUsuario: this.tipoUsuario
        })
        this.sucesso = 'Conta criada com sucesso! Redirecionando...'
        setTimeout(() => this.$router.push('/login'), 2000)
      } catch (err) {
        this.erro = err.response?.data?.erro || 'Erro ao cadastrar'
      } finally {
        this.carregando = false
      }
    }
  }
}
</script>

<style scoped>
.pagina {
  display: flex;
  min-height: 100vh;
  font-family: 'Segoe UI', sans-serif;
}

.lateral {
  width: 42%;
  background: linear-gradient(160deg, #1b5e20 0%, #388e3c 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem 2.5rem;
}
.lateral-conteudo { max-width: 360px; width: 100%; }
.marca { margin-bottom: 1rem; }
.lateral h1 { font-size: 1.9rem; margin-bottom: 0.75rem; font-weight: 700; }
.desc { font-size: 0.95rem; opacity: 0.85; margin-bottom: 1.75rem; line-height: 1.7; }
.info-box {
  background: rgba(255,255,255,0.12);
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: 10px;
  padding: 0.9rem 1.1rem;
  margin-bottom: 0.75rem;
}
.info-box p {
  font-size: 0.92rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.4rem;
}
.info-sub { font-size: 0.82rem; opacity: 0.75; margin-top: 0.2rem; font-weight: 400; }

.formulario {
  width: 58%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem 2.5rem;
  background: #f8fafc;
}
.form-box { width: 100%; max-width: 500px; }
.form-box h2 {
  font-size: 1.75rem;
  color: #0f172a;
  margin-bottom: 0.4rem;
  font-weight: 700;
}
.subtitulo { color: #64748b; font-size: 0.9rem; margin-bottom: 2rem; line-height: 1.5; }

.linha-dupla { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.campo { margin-bottom: 1.2rem; }
label {
  display: block;
  font-size: 0.82rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.4rem;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}
input, select {
  width: 100%;
  padding: 0.8rem 1rem;
  border: 1.5px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.95rem;
  background: white;
  color: #0f172a;
  transition: border-color 0.2s, box-shadow 0.2s;
  font-family: inherit;
  box-sizing: border-box;
}
input:focus, select:focus {
  outline: none;
  border-color: #2e7d32;
  box-shadow: 0 0 0 3px rgba(46,125,50,0.1);
}
input::placeholder { color: #94a3b8; }

.input-icon {
  position: relative;
  display: flex;
  align-items: center;
}
.icone-input {
  position: absolute;
  left: 0.75rem;
  color: #94a3b8;
  pointer-events: none;
}
.input-icon input {
  padding-left: 2.4rem;
}

.btn-cadastrar {
  width: 100%;
  padding: 0.9rem;
  background: #2e7d32;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: 0.5rem;
  transition: background 0.2s, transform 0.1s;
  font-family: inherit;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}
.btn-cadastrar:hover:not(:disabled) { background: #1b5e20; transform: translateY(-1px); }
.btn-cadastrar:active:not(:disabled) { transform: translateY(0); }
.btn-cadastrar:disabled { background: #a5d6a7; cursor: not-allowed; }

.alerta {
  padding: 0.8rem 1rem;
  border-radius: 8px;
  margin-bottom: 1.2rem;
  font-size: 0.88rem;
}
.erro { background: #fef2f2; color: #dc2626; border: 1px solid #fecaca; }
.sucesso { background: #f0fdf4; color: #166534; border: 1px solid #bbf7d0; }

.rodape { text-align: center; margin-top: 1.5rem; color: #64748b; font-size: 0.9rem; }
.rodape a { color: #2e7d32; font-weight: 600; text-decoration: none; }
.rodape a:hover { text-decoration: underline; }

@media (max-width: 900px) {
  .lateral { width: 45%; padding: 2rem; }
  .formulario { width: 55%; padding: 2rem; }
}
@media (max-width: 700px) {
  .pagina { flex-direction: column; }
  .lateral { width: 100%; padding: 2rem; }
  .formulario { width: 100%; padding: 2rem 1.5rem; }
  .linha-dupla { grid-template-columns: 1fr; }
}
</style>
