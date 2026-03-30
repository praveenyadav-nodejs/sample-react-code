const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000'
const AUTH_TOKEN_STORAGE_KEY = 'authToken'

export function getAuthToken() {
  // Prefer runtime token (set via AuthToken UI), but allow build-time fallback.
  const stored = window.localStorage.getItem(AUTH_TOKEN_STORAGE_KEY)
  if (stored) return stored

  return import.meta.env.VITE_AUTH_TOKEN ?? ''
}

export function setAuthToken(token) {
  window.localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, token)
}

export function clearAuthToken() {
  window.localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY)
}

function buildUrl(path) {
  const trimmedBase = String(API_BASE_URL).replace(/\/+$/, '')
  const trimmedPath = String(path).startsWith('/') ? path : `/${path}`
  return `${trimmedBase}${trimmedPath}`
}

async function readJsonOrNull(response) {
  const text = await response.text()
  if (!text) return null
  return JSON.parse(text)
}

export async function request(path, { method = 'GET', body, headers } = {}) {
  const url = buildUrl(path)
  const token = getAuthToken()

  const finalHeaders = {
    ...(headers ?? {}),
  }

  // Only attach JSON content-type when we send a JSON body.
  if (body !== undefined && body !== null) {
    finalHeaders['Content-Type'] = 'application/json'
  }

  if (token) {
    finalHeaders.Authorization = `Bearer ${token}`
  }

  const res = await fetch(url, {
    method,
    headers: finalHeaders,
    body: body !== undefined && body !== null ? JSON.stringify(body) : undefined,
  })

  const data = await readJsonOrNull(res)
  if (!res.ok) {
    const message =
      data?.message ||
      data?.error ||
      data?.statusMessage ||
      `Request failed with ${res.status}`
    throw new Error(message)
  }

  return data
}

