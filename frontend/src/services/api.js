import axios from 'axios'

// URL base do backend
const api = axios.create({
  baseURL: 'http://localhost:3005'
})

// Adiciona o token automaticamente em todas as requisições
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default api
