import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext()

export const authHeader = () => ({ Authorization: `Bearer ${localStorage.getItem('token')}` })

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  async function load() {
    if (!localStorage.getItem('token')) return setUser(null)
    const res = await fetch('/api/auth/me', { headers: authHeader() })
    if (res.ok) return setUser(await res.json())
    if (res.status === 401) localStorage.removeItem('token')
    setUser(null)
  }

  useEffect(() => { load() }, [])

  async function enter(mode, username, password) {
    const res = await fetch(`/api/auth/${mode}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    })
    if (!res.ok) return res.status
    const { token } = await res.json()
    localStorage.setItem('token', token)
    await load()
  }

  function logout() {
    localStorage.removeItem('token')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, enter, logout, reload: load }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)