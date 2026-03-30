import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { clearAuthToken, getAuthToken, setAuthToken } from '../api/httpClient.js'
import * as authApi from '../api/authApi.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [signupSuccess, setSignupSuccess] = useState('')

  useEffect(() => {
    setToken(getAuthToken())
  }, [])

  const login = useCallback(async ({ email, password }) => {
    setLoading(true)
    setError('')
    try {
      const data = await authApi.signIn({ email, password })
      const accessToken = data?.accessToken
      if (!accessToken) throw new Error('Login failed: missing accessToken')
      setAuthToken(accessToken)
      setToken(accessToken)
      return true
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Login failed')
      return false
    } finally {
      setLoading(false)
    }
  }, [])

  const signup = useCallback(async ({ email, password }) => {
    setLoading(true)
    setError('')
    setSignupSuccess('')
    try {
      await authApi.signUp({ email, password })
      setSignupSuccess('Signup successful. Please login.')
      return true
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Signup failed')
      return false
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    clearAuthToken()
    setToken('')
  }, [])

  const value = useMemo(
    () => ({
      token,
      loading,
      error,
      signupSuccess,
      login,
      signup,
      logout,
    }),
    [token, loading, error, signupSuccess, login, signup, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return ctx
}

