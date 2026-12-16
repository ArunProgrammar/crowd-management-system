import { useQuery } from '@tanstack/react-query'
import { fetchOverviewDashboard } from '../services/dashboardService.js'

function useOverviewDashboard() {
  return useQuery({
    queryKey: ['dashboard', 'overview'],
    queryFn: fetchOverviewDashboard,
    refetchInterval: 60_000,
  })
}

export default useOverviewDashboard
