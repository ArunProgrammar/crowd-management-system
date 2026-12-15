import { useState } from 'react'
import { fetchDemoAccount } from '../services/authService.js'

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [status, setStatus] = useState({ type: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus({ type: '', message: '' })
    setIsSubmitting(true)

    try {
      await fetchDemoAccount()
      setStatus({
        type: 'success',
        message: `Demo API connected. Welcome, ${username}!`,
      })
    } catch {
      setStatus({
        type: 'error',
        message: 'Unable to reach the demo API. Please try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="login-page">
      <section className="login-intro" aria-label="Welcome">
        <h1>Welcome to the<br />Crowd Management System</h1>
      </section>

      <section className="login-card" aria-label="Log in">
        <header className="login-brand">
          <span className="brand-name">kloudspot</span>
        </header>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="username">Log In *</label>
            <input
              autoComplete="username"
              id="username"
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Enter your username"
              required
              value={username}
            />
          </div>

          <div className="field">
            <label htmlFor="password">Password *</label>
            <div className="password-input">
              <input
                autoComplete="current-password"
                id="password"
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                required
                type={showPassword ? 'text' : 'password'}
                value={password}
              />
              <button
                aria-pressed={showPassword}
                className="password-toggle"
                onClick={() => setShowPassword((isVisible) => !isVisible)}
                type="button"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <button className="login-submit" disabled={isSubmitting} type="submit">
            {isSubmitting ? 'Connecting…' : 'Login'}
          </button>
          {status.message && (
            <p className={`login-status ${status.type}`} role="status">
              {status.message}
            </p>
          )}
        </form>
      </section>
    </main>
  )
}

export default Login
