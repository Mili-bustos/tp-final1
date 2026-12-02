import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3000',
  headers: { 'Content-Type': 'application/json' }
})

export const obtenerEventos = async () => (await api.get('/eventos')).data
export const obtenerEvento = async (id) => (await api.get(`/eventos/${id}`)).data
export default api