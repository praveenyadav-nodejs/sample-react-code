import { useMemo, useState } from 'react'
import { useAuth } from '../hooks/useAuth.js'

function AuthFormField({ label, children, error }) {
  return (
    <div className="field">
      <div className="label">{label}</div>
      {children}
      {error ? <div className="error">{error}</div> : null}
    </div>
  )
}

export default function AuthPage() {
  const { loading, error, signupSuccess, login, signup } = useAuth()
  const [mode, setMode] = useState('login') // 'login' | 'signup'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [localErrors, setLocalErrors] = useState({})

  const submitLabel = mode === 'login' ? 'Login' : 'Sign up'

  const title = useMemo(() => (mode === 'login' ? 'Login' : 'Sign up'), [mode])

  async function onSubmit(e) {
    e.preventDefault()
    const nextErrors = {}

    if (mode === 'login') {
      if (!email.trim()) nextErrors.email = 'Email is required.'
    } else {
      if (!email.trim()) nextErrors.email = 'Email is required.'
    }

    if (!password.trim()) nextErrors.password = 'Password is required.'

    setLocalErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    if (mode === 'login') {
      await login({ email: email.trim(), password })
    } else {
      await signup({ email: email.trim(), password })
    }
  }

  return (
    <div className="app" style={{ maxWidth: 720 }}>
      <div className="card">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <h2 style={{ margin: 0 }}>{title}</h2>
          <div className="row">
            <button
              className="btn"
              type="button"
              onClick={() => {
                setMode('login')
                setLocalErrors({})
              }}
              disabled={loading || mode === 'login'}
            >
              Login
            </button>
            <button
              className="btn"
              type="button"
              onClick={() => {
                setMode('signup')
                setLocalErrors({})
              }}
              disabled={loading || mode === 'signup'}
              style={{ marginLeft: 10 }}
            >
              Sign up
            </button>
          </div>
        </div>

        {error ? (
          <div className="banner bannerError" role="alert" style={{ marginTop: 12 }}>
            {error}
          </div>
        ) : null}
        {signupSuccess ? (
          <div className="banner" style={{ marginTop: 12, background: 'rgba(22, 163, 74, 0.06)', borderColor: 'rgba(22, 163, 74, 0.25)' }}>
            {signupSuccess}
          </div>
        ) : null}

        <form onSubmit={onSubmit} style={{ marginTop: 12 }}>
          {mode === 'signup' || mode === 'login' ? (
            <div style={{ marginTop: 10 }}>
              <AuthFormField label="Email" error={localErrors.email}>
                <input
                  className="input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  disabled={loading}
                />
              </AuthFormField>
            </div>
          ) : null}

          <div style={{ marginTop: 10 }}>
            <AuthFormField label="Password" error={localErrors.password}>
              <input
                className="input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                disabled={loading}
              />
            </AuthFormField>
          </div>

          <div style={{ marginTop: 14, display: 'flex', justifyContent: 'flex-end' }}>
            <button className="btn btnPrimary" type="submit" disabled={loading}>
              {loading ? `${submitLabel}...` : submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

