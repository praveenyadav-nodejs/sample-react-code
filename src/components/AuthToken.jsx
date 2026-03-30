import { useEffect, useState } from 'react'
import { clearAuthToken, getAuthToken, setAuthToken } from '../api/httpClient.js'

export default function AuthToken() {
  const [token, setToken] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    setToken(getAuthToken())
  }, [])

  function onSave() {
    const trimmed = token.trim()
    setAuthToken(trimmed)
    setMessage(trimmed ? 'Token saved.' : 'Token cleared.')
    setTimeout(() => setMessage(''), 1500)
  }

  function onClear() {
    setToken('')
    clearAuthToken()
    setMessage('Token cleared.')
    setTimeout(() => setMessage(''), 1500)
  }

  return (
    <div className="banner">
      <div className="field">
        <div className="label">Auth (JWT bearer)</div>
        <input
          className="input"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          placeholder="Paste access token (for /tasks)"
          spellCheck={false}
          autoComplete="off"
        />
      </div>
      <div className="row" style={{ marginTop: 10, justifyContent: 'space-between' }}>
        <div className="muted">
          Backend expects `Authorization: Bearer &lt;token&gt;`.
        </div>
        <div className="row">
          <button
            className="btn btnPrimary"
            type="button"
            onClick={onSave}
            disabled={token.trim().length === 0}
          >
            Save
          </button>
          <button className="btn" type="button" onClick={onClear}>
            Clear
          </button>
        </div>
      </div>
      {message ? <div className="muted" style={{ marginTop: 10 }}>{message}</div> : null}
    </div>
  )
}

