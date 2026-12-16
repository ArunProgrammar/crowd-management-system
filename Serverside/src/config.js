import 'dotenv/config'

const clientOrigins = (
  process.env.CLIENT_ORIGINS ??
  'http://localhost:5173,http://127.0.0.1:5173'
)
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

export const config = {
  port: Number(process.env.PORT ?? 3000),
  clientOrigins,
  database: {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD ?? '',
    name: process.env.DB_NAME,
  },
  jwtSecret: process.env.JWT_SECRET ?? '',
}

export function validateConfig() {
  const missing = ['DB_HOST', 'DB_USER', 'DB_NAME', 'JWT_SECRET'].filter(
    (name) => !process.env[name]?.trim(),
  )

  if (missing.length > 0) {
    throw new Error(`Missing required environment values: ${missing.join(', ')}`)
  }

  if (!Number.isInteger(config.port) || config.port < 1 || config.port > 65535) {
    throw new Error('PORT must be a valid TCP port.')
  }

  if (
    !Number.isInteger(config.database.port) ||
    config.database.port < 1 ||
    config.database.port > 65535
  ) {
    throw new Error('DB_PORT must be a valid TCP port.')
  }

  if (Buffer.byteLength(config.jwtSecret, 'utf8') < 32) {
    throw new Error('JWT_SECRET must be at least 32 bytes.')
  }
}
