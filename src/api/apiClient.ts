const API_BASE =
  import.meta.env.VITE_API_BASE || 'https://portfolio-backend-46fg.onrender.com'

const TOKEN_KEY = 'vidaAdminToken'

export function setAdminToken (token: string | null) {
  if (token) localStorage.setItem(TOKEN_KEY, token)
  else localStorage.removeItem(TOKEN_KEY)
}

export function getAdminToken (): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

export async function apiRequest<T = any> (
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getAdminToken()

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    credentials: 'include',
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {})
    }
  })

  const raw = await response.text()
  let data: any = {}
  try {
    data = raw ? JSON.parse(raw) : {}
  } catch {
    data = { message: raw }
  }

  if (!response.ok) {
    const err: any = new Error(
      data.message || data.error || raw || `Request failed (${response.status})`
    )
    err.status = response.status
    throw err
  }
  return data as T
}
