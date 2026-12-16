import apiClient from './apiClient.js'

export async function fetchOccupancyDashboard() {
  const response = await apiClient.get('/dashboard/occupancy')
  return response.data
}

export async function fetchDemographicsDashboard() {
  const response = await apiClient.get('/dashboard/demographics')
  return response.data
}

export async function fetchCrowdEntries({ page, pageSize }) {
  const response = await apiClient.get('/dashboard/crowd-entries', {
    params: { page, pageSize },
  })
  return response.data
}

export async function fetchOverviewDashboard() {
  const [occupancy, demographics] = await Promise.all([
    fetchOccupancyDashboard(),
    fetchDemographicsDashboard(),
  ])

  return { occupancy, demographics }
}
