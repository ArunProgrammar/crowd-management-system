import { useState } from 'react'
import { isAxiosError } from 'axios'
import { useNavigate } from 'react-router-dom'
import BrandMark from '../components/BrandMark.jsx'
import usePasswordVisibility from '../hooks/usePasswordVisibility.js'
import { storeAccessToken } from '../services/apiClient.js'
import { signIn } from '../services/authService.js'
import './LoginPage.less'

function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const { isPasswordVisible, togglePasswordVisibility } = usePasswordVisibility()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setErrorMessage('')
    setIsSubmitting(true)

    try {
      const result = await signIn({ email, password })

      if (typeof result.token !== 'string' || result.token.length === 0) {
        throw new Error('The server did not return an access token.')
      }

      storeAccessToken(result.token)
      navigate('/overview', { replace: true })
    } catch (error) {
      const apiMessage = isAxiosError(error)
        ? error.response?.data?.message
        : error.message
      setErrorMessage(
        typeof apiMessage === 'string'
          ? apiMessage
          : 'Unable to sign in. Check your connection and try again.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="login-shell min-h-screen">
      <div className="login-backdrop" aria-hidden="true" />
      <div className="login-shade" aria-hidden="true" />

      <section className="login-content" aria-label="Sign in">
        <div className="welcome-copy">
          <p className="welcome-copy__eyebrow">A better view of every space</p>
          <h1>
            Welcome to the
            <br />
            Crowd Management System
          </h1>
          <p className="welcome-copy__description">
            Understand movement. Make every space work better.
          </p>
        </div>

        <div className="login-card">
          <header className="login-card__header">
            <BrandMark />
            <span className="login-card__tagline">SPACE, IN SYNC.</span>
          </header>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="login-form__intro">
              <h2>Welcome back</h2>
              <p>Sign in to continue to your workspace.</p>
            </div>

            <label className="form-field" htmlFor="email">
              <span className="form-field__label">Email</span>
              <input
                autoComplete="email"
                id="email"
                name="email"
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email"
                required
                type="email"
                value={email}
              />
            </label>

            <label className="form-field" htmlFor="password">
              <span className="form-field__label">Password</span>
              <span className="password-input">
                <input
                  autoComplete="current-password"
                  id="password"
                  name="password"
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  required
                  type={isPasswordVisible ? 'text' : 'password'}
                  value={password}
                />
                <button
                  aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
                  className="password-input__toggle"
                  onClick={togglePasswordVisibility}
                  type="button"
                >
                  {isPasswordVisible ? 'Hide' : 'Show'}
                </button>
              </span>
            </label>

            {errorMessage && (
              <p className="login-form__message login-form__message--error" role="alert">
                {errorMessage}
              </p>
            )}

            <button className="login-form__submit" disabled={isSubmitting} type="submit">
              {isSubmitting ? 'Signing in…' : 'Sign in'}
            </button>

            <p className="login-form__support">
              Need help? <a href="mailto:support@nexora.example">Contact support</a>
            </p>
          </form>
        </div>
      </section>

      <footer className="login-footer">
        <span>© {new Date().getFullYear()} Nexora</span>
        <span>Space, understood.</span>
      </footer>
    </main>
  )
}

export default LoginPage
