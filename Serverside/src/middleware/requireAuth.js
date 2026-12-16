import jwt from 'jsonwebtoken'
import { config } from '../config.js'

function requireAuth(req, res, next) {
  const authorization = req.get('authorization')
  const [scheme, token] = authorization?.split(' ') ?? []

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'A valid bearer token is required.' })
  }

  try {
    req.auth = jwt.verify(token, config.jwtSecret, {
      issuer: 'crowd-management-api',
      audience: 'crowd-management-client',
    })
    return next()
  } catch (error) {
    if (
      error.name === 'JsonWebTokenError' ||
      error.name === 'TokenExpiredError' ||
      error.name === 'NotBeforeError'
    ) {
      return res.status(401).json({ message: 'Your session is invalid or expired.' })
    }

    return next(error)
  }
}

export default requireAuth
