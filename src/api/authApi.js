import { request } from './httpClient.js'

export async function signUp({ email, password }) {
  return request('/auth/signup', { method: 'POST', body: { email, password } })
}

export async function signIn({ email, password }) {
  return request('/auth/signin', {
    method: 'POST',
    body: { email, password },
  })
}

