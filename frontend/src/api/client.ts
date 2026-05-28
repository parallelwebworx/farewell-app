import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api/v1'

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const raw = localStorage.getItem('heartsend-auth')
  if (raw) {
    try {
      const state = JSON.parse(raw)
      const token = state?.state?.accessToken
      if (token) config.headers.Authorization = `Bearer ${token}`
    } catch {
      // ignore
    }
  }
  return config
})

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true
      const raw = localStorage.getItem('heartsend-auth')
      if (raw) {
        try {
          const state = JSON.parse(raw)
          const refreshToken = state?.state?.refreshToken
          if (refreshToken) {
            const res = await axios.post(`${BASE_URL}/auth/token/refresh/`, { refresh: refreshToken })
            const newAccess = res.data.access
            const parsed = JSON.parse(raw)
            parsed.state.accessToken = newAccess
            localStorage.setItem('heartsend-auth', JSON.stringify(parsed))
            original.headers.Authorization = `Bearer ${newAccess}`
            return api(original)
          }
        } catch {
          // refresh failed — let error propagate
        }
      }
    }
    return Promise.reject(error)
  }
)

export default api
