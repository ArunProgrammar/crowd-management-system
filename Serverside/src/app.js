import bodyParser from 'body-parser'
import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import { config } from './config.js'
import requireAuth from './middleware/requireAuth.js'
import authRoutes from './routes/authRoutes.js'
import dashboardRoutes from './routes/dashboardRoutes.js'

const app = express()

app.disable('x-powered-by')
app.use(helmet())
app.use(cors({ origin: config.clientOrigins }))
app.use(bodyParser.json({ limit: '10kb' }))

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/auth', authRoutes)
app.use('/api/dashboard', requireAuth, dashboardRoutes)
app.use('/api', (_req, res) => {
  res.status(404).json({ message: 'API route not found.' })
})

app.use((error, _req, res, next) => {
  if (res.headersSent) {
    return next(error)
  }

  const status = error.statusCode ?? error.status
  if (status === 400) {
    return res.status(400).json({ message: 'Invalid JSON request body.' })
  }

  console.error('API request failed:', error)
  return res.status(500).json({ message: 'Internal server error.' })
})

export default app
