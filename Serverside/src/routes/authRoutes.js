import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { rateLimit } from 'express-rate-limit'
import jwt from 'jsonwebtoken'
import { config } from '../config.js'
import { pool } from '../db.js'

const router = Router()
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many login attempts. Please try again later.' },
})
const tokenLifetime = '1h'

router.post('/login', loginLimiter, async (req, res, next) => {
  try {
    const { email, password } = req.body ?? {}
    const normalizedEmail =
      typeof email === 'string' ? email.trim().toLowerCase() : ''

    if (
      typeof password !== 'string' ||
      normalizedEmail.length === 0 ||
      normalizedEmail.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) ||
      password.length === 0 ||
      Buffer.byteLength(password, 'utf8') > 72
    ) {
      return res.status(400).json({
        message: 'Enter a valid email address and password within the allowed length.',
      })
    }

    const [users] = await pool.execute(
      `SELECT id, email, password_hash, role, is_active
       FROM users
       WHERE email = ?
       LIMIT 1`,
      [normalizedEmail],
    )
    const user = users[0]

    if (
      !user ||
      !user.is_active ||
      !(await bcrypt.compare(password, user.password_hash))
    ) {
      return res.status(401).json({ message: 'Invalid email or password.' })
    }

    const userId = String(user.id)
    const token = jwt.sign(
      { role: user.role },
      config.jwtSecret,
      {
        subject: userId,
        issuer: 'crowd-management-api',
        audience: 'crowd-management-client',
        expiresIn: tokenLifetime,
      },
    )

    return res.json({
      token,
      tokenType: 'Bearer',
      expiresIn: tokenLifetime,
      user: {
        id: userId,
        email: user.email,
        role: user.role,
      },
    })
  } catch (error) {
    return next(error)
  }
})

export default router
