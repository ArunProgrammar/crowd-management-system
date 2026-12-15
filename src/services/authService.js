import axios from 'axios'

const demoApi = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
})

export async function fetchDemoAccount() {
  const { data } = await demoApi.get('/users/1')
  return data
}
