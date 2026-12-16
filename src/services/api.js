import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://my-json-server.typicode.com/NahuelING/sabores-del-valle',
  headers: { 'Content-Type': 'application/json' }
})

export const platosApi = {
  getAll: () => api.get('/platos'),
  getById: (id) => api.get(`/platos/${id}`),
  create: (data) => api.post('/platos', data),
  update: (id, data) => api.put(`/platos/${id}`, data),
  remove: (id) => api.delete(`/platos/${id}`)
}

export const pedidosApi = {
  getAll: () => api.get('/pedidos'),
  create: (data) => api.post('/pedidos', data),
  update: (id, data) => api.put(`/pedidos/${id}`, data),
  remove: (id) => api.delete(`/pedidos/${id}`)
}

export default api
