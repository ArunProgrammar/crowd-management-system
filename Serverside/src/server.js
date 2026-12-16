import { config, validateConfig } from './config.js'
import app from './app.js'

validateConfig()

app.listen(config.port, () => {
  console.log(`Crowd Management API listening on port ${config.port}`)
})
