import axios from 'axios'

export const AUTH_TOKEN_KEY = 'nexora.accessToken'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((request) => {
  const token = getAccessToken()

  if (token) {
    request.headers.Authorization = `Bearer ${token}`
  }

  return request
})

export function getAccessToken() {
  return window.sessionStorage.getItem(AUTH_TOKEN_KEY)
}

export function storeAccessToken(token) {
  window.sessionStorage.setItem(AUTH_TOKEN_KEY, token)
}

export function clearAccessToken() {
  window.sessionStorage.removeItem(AUTH_TOKEN_KEY)
}

export default apiClient
