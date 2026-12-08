const API = 'http://localhost:8080/api'

export function getToken() {
  return localStorage.getItem('banking_token')
}

async function request(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) }
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`
  const response = await fetch(`${API}${path}`, { ...options, headers })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.message || `Request failed (${response.status})`)
  return data
}

export const api = {
  register: (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  account: () => request('/accounts/me'),
  transactions: () => request('/transactions'),
  deposit: (amount) => request('/transactions/deposit', { method: 'POST', body: JSON.stringify({ amount: Number(amount) }) }),
  withdraw: (amount) => request('/transactions/withdraw', { method: 'POST', body: JSON.stringify({ amount: Number(amount) }) })
}
