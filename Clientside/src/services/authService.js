import axios from 'axios'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

export async function signIn(credentials) {
  const response = await apiClient.post('/auth/login', credentials)
  return response.data
}
