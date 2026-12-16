import { randomUUID } from 'node:crypto'
import { stdin, stdout } from 'node:process'
import { createInterface } from 'node:readline'
import bcrypt from 'bcryptjs'
import { pool } from '../src/db.js'
import { validateConfig } from '../src/config.js'

function ask(question) {
  const prompt = createInterface({ input: stdin, output: stdout })

  return new Promise((resolve) => {
    prompt.question(question, (answer) => {
      prompt.close()
      resolve(answer.trim())
    })
  })
}

function askForPassword() {
  if (!stdin.isTTY || !stdout.isTTY) {
    throw new Error('Run this command from an interactive terminal.')
  }

  stdout.write('Password (input hidden): ')
  stdin.setRawMode(true)
  stdin.resume()

  return new Promise((resolve, reject) => {
    let password = ''

    const cleanup = () => {
      stdin.off('data', handleInput)
      stdin.setRawMode(false)
      stdin.pause()
    }

    const handleInput = (buffer) => {
      for (const character of buffer.toString('utf8')) {
        if (character === '\u0003') {
          cleanup()
          stdout.write('\n')
          reject(new Error('User creation cancelled.'))
          return
        }

        if (character === '\r' || character === '\n') {
          cleanup()
          stdout.write('\n')
          resolve(password)
          return
        }

        if (character === '\u007f' || character === '\b') {
          password = password.slice(0, -1)
        } else if (character >= ' ') {
          password += character
        }
      }
    }

    stdin.on('data', handleInput)
  })
}

async function main() {
  validateConfig()

  const email = (await ask('Email: ')).toLowerCase()
  const password = await askForPassword()

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Enter a valid email address.')
  }

  if (password.length < 12 || Buffer.byteLength(password, 'utf8') > 72) {
    throw new Error('Password must be at least 12 characters and at most 72 bytes.')
  }

  const passwordHash = await bcrypt.hash(password, 12)
  await pool.execute(
    'INSERT INTO users (id, email, password_hash) VALUES (?, ?, ?)',
    [randomUUID(), email, passwordHash],
  )

  console.log(`Created user "${email}".`)
}

try {
  await main()
} catch (error) {
  console.error(`Could not create user: ${error.message}`)
  process.exitCode = 1
} finally {
  await pool.end()
}
