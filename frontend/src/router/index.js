import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Cadastro from '../views/Cadastro.vue'
import Agendamento from '../views/Agendamento.vue'
import Painel from '../views/Painel.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login },
  { path: '/cadastro', component: Cadastro },
  { path: '/agendamento', component: Agendamento, meta: { requerLogin: true } },
  { path: '/painel', component: Painel, meta: { requerLogin: true } }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Proteção de rotas: se não tem token, volta pro login
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (to.meta.requerLogin && !token) {
    next('/login')
  } else {
    next()
  }
})

export default router
