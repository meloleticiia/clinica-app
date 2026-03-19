<template>
  <div class="pagina">
    <div class="lateral">
      <div class="lateral-conteudo">
        <div class="marca">
          <Hospital :size="40" color="white" />
        </div>
        <h1>Clínica App</h1>
        <p class="desc">Sistema de Atendimento Inteligente para clínicas médicas.</p>
        <ul>
          <li><CircleCheck :size="16" /> Agendamento de consultas</li>
          <li><CircleCheck :size="16" /> Verificação de horários</li>
          <li><CircleCheck :size="16" /> Consulta de endereço por CEP</li>
          <li><CircleCheck :size="16" /> Previsão do tempo integrada</li>
          <li><CircleCheck :size="16" /> Painel administrativo</li>
        </ul>
      </div>
    </div>

    <div class="formulario">
      <div class="form-box">
        <h2>Bem-vindo de volta</h2>
        <p class="subtitulo">Faça login para acessar o sistema</p>

        <div v-if="erro" class="alerta erro">
          <TriangleAlert :size="16" /> {{ erro }}
        </div>

        <form @submit.prevent="entrar">
          <div class="campo">
            <label>E-mail</label>
            <div class="input-icon">
              <Mail :size="16" class="icone-input" />
              <input v-model="email" type="email" placeholder="seu@email.com" required />
            </div>
          </div>
          <div class="campo">
            <label>Senha</label>
            <div class="input-icon">
              <Lock :size="16" class="icone-input" />
              <input v-model="senha" type="password" placeholder="••••••••" required />
            </div>
          </div>
          <button type="submit" class="btn-entrar">
            Entrar no sistema <LogIn :size="16" />
          </button>
        </form>

        <p class="rodape">
          Não tem conta?
          <router-link to="/cadastro">Cadastre-se gratuitamente</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import api from '../services/api'
import { Hospital, CircleCheck, Mail, Lock, LogIn, TriangleAlert } from 'lucide-vue-next'

export default {
  name: 'Login',
  components: { Hospital, CircleCheck, Mail, Lock, LogIn, TriangleAlert },
  data() {
    return { email: '', senha: '', erro: '' }
  },
  methods: {
    async entrar() {
      try {
        this.erro = ''
        const resposta = await api.post('/auth/login', {
          email: this.email,
          senha: this.senha
        })
        localStorage.setItem('token', resposta.data.token)
        this.$router.push('/painel')
      } catch (err) {
        this.erro = err.response?.data?.erro || 'Erro ao fazer login'
      }
    }
  }
}
</script>

<style scoped>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.pagina {
  display: flex;
  min-height: 100vh;
  font-family: "Segoe UI", sans-serif;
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
.lateral-conteudo {
  max-width: 360px;
  width: 100%;
}
.marca {
  margin-bottom: 1rem;
}
.lateral h1 {
  font-size: 2rem;
  margin-bottom: 0.75rem;
  font-weight: 700;
}
.desc {
  font-size: 0.95rem;
  opacity: 0.85;
  margin-bottom: 1.5rem;
  line-height: 1.6;
}
.lateral ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}
.lateral ul li {
  font-size: 0.95rem;
  opacity: 0.9;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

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

.btn-entrar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  width: 58%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem 2.5rem;
  background: #f8fafc;
}
.form-box {
  width: 100%;
  max-width: 420px;
}
.form-box h2 {
  font-size: 1.75rem;
  color: #0f172a;
  margin-bottom: 0.4rem;
  font-weight: 700;
}
.subtitulo {
  color: #64748b;
  font-size: 0.9rem;
  margin-bottom: 2rem;
  line-height: 1.5;
}

.campo {
  margin-bottom: 1.2rem;
}
label {
  display: block;
  font-size: 0.82rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.4rem;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}
input {
  width: 100%;
  padding: 0.8rem 1rem;
  border: 1.5px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.95rem;
  background: white;
  color: #0f172a;
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
  font-family: inherit;
  box-sizing: border-box;
}
input:focus {
  outline: none;
  border-color: #2e7d32;
  box-shadow: 0 0 0 3px rgba(46, 125, 50, 0.1);
}
input::placeholder {
  color: #94a3b8;
}

.btn-entrar {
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
  transition:
    background 0.2s,
    transform 0.1s;
  font-family: inherit;
}
.btn-entrar:hover {
  background: #1b5e20;
  transform: translateY(-1px);
}
.btn-entrar:active {
  transform: translateY(0);
}

.formulario {
  padding: 0.8rem 1rem;
  border-radius: 8px;
  margin-bottom: 1.2rem;
  font-size: 0.88rem;
}
.erro {
  background: #fef2f2;
  color: #dc2626;
  border: 1px solid #fecaca;
}

.rodape {
  text-align: center;
  margin-top: 1.5rem;
  color: #64748b;
  font-size: 0.9rem;
}
.rodape a {
  color: #2e7d32;
  font-weight: 600;
  text-decoration: none;
}
.rodape a:hover {
  text-decoration: underline;
}

@media (max-width: 900px) {
  .lateral {
    width: 45%;
    padding: 2rem;
  }
  .formulario {
    width: 55%;
    padding: 2rem;
  }
}
@media (max-width: 700px) {
  .pagina {
    flex-direction: column;
  }
  .lateral {
    width: 100%;
    padding: 2rem;
  }
  .lateral ul {
    display: none;
  }
  .formulario {
    width: 100%;
    padding: 2rem 1.5rem;
  }
}
</style>
