import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { fetchCrowdEntries } from '../services/dashboardService.js'

function useCrowdEntries(page, pageSize) {
  return useQuery({
    queryKey: ['dashboard', 'crowd-entries', page, pageSize],
    queryFn: () => fetchCrowdEntries({ page, pageSize }),
    placeholderData: keepPreviousData,
  })
}

export default useCrowdEntries
