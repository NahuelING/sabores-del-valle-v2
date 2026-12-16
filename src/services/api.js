import axios from 'axios'
import seed from './seed.json'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'
const USE_LOCAL = import.meta.env.VITE_USE_LOCAL_API === 'true'

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
})

function loadStore() {
  const raw = localStorage.getItem('sv_store')
  if (raw) return JSON.parse(raw)
  const initial = { platos: seed.platos, pedidos: seed.pedidos }
  localStorage.setItem('sv_store', JSON.stringify(initial))
  return initial
}

function saveStore(store) {
  localStorage.setItem('sv_store', JSON.stringify(store))
}

function nextId(items) {
  const max = items.reduce((m, it) => Math.max(m, Number(it.id) || 0), 0)
  return String(max + 1)
}

function localDb(resource) {
  return {
    async getAll() {
      const store = loadStore()
      return { data: [...(store[resource] || [])] }
    },
    async getById(id) {
      const store = loadStore()
      const item = (store[resource] || []).find((x) => String(x.id) === String(id))
      if (!item) throw new Error('Not found')
      return { data: item }
    },
    async create(payload) {
      const store = loadStore()
      const items = store[resource] || []
      const item = { ...payload, id: nextId(items) }
      items.push(item)
      store[resource] = items
      saveStore(store)
      return { data: item }
    },
    async update(id, payload) {
      const store = loadStore()
      const items = store[resource] || []
      const idx = items.findIndex((x) => String(x.id) === String(id))
      if (idx === -1) throw new Error('Not found')
      items[idx] = { ...payload, id: String(id) }
      store[resource] = items
      saveStore(store)
      return { data: items[idx] }
    },
    async remove(id) {
      const store = loadStore()
      store[resource] = (store[resource] || []).filter((x) => String(x.id) !== String(id))
      saveStore(store)
      return { data: {} }
    }
  }
}

const remote = (resource) => ({
  getAll: () => api.get(`/${resource}`),
  getById: (id) => api.get(`/${resource}/${id}`),
  create: (data) => api.post(`/${resource}`, data),
  update: (id, data) => api.put(`/${resource}/${id}`, data),
  remove: (id) => api.delete(`/${resource}/${id}`)
})

const platosSource = USE_LOCAL ? localDb('platos') : remote('platos')
const pedidosSource = USE_LOCAL ? localDb('pedidos') : remote('pedidos')

export const platosApi = platosSource
export const pedidosApi = pedidosSource

export default api
