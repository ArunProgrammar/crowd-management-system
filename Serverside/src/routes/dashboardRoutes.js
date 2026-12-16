import { Router } from 'express'
import {
  demographicsDashboard,
  occupancyDashboard,
} from '../data/dashboardMockData.js'
import { crowdEntries } from '../data/crowdEntriesMockData.js'

const router = Router()
const DEFAULT_PAGE_SIZE = 10
const MAX_PAGE_SIZE = 100

function parsePositiveInteger(value, defaultValue) {
  if (value === undefined) return defaultValue
  if (typeof value !== 'string' || !/^[1-9]\d*$/.test(value)) return null

  const parsedValue = Number(value)
  return Number.isSafeInteger(parsedValue) ? parsedValue : null
}

router.get('/occupancy', (_req, res) => {
  res.json(occupancyDashboard)
})

router.get('/demographics', (_req, res) => {
  res.json(demographicsDashboard)
})

router.get('/crowd-entries', (req, res) => {
  const page = parsePositiveInteger(req.query.page, 1)
  const pageSize = parsePositiveInteger(req.query.pageSize, DEFAULT_PAGE_SIZE)

  if (page === null || pageSize === null || pageSize > MAX_PAGE_SIZE) {
    return res.status(400).json({
      message: `Page and pageSize must be positive integers; pageSize cannot exceed ${MAX_PAGE_SIZE}.`,
    })
  }

  const totalRecords = crowdEntries.length
  const totalPages = Math.ceil(totalRecords / pageSize)
  const startIndex = (page - 1) * pageSize

  return res.json({
    records: crowdEntries.slice(startIndex, startIndex + pageSize),
    pagination: {
      page,
      pageSize,
      totalRecords,
      totalPages,
    },
  })
})

export default router
