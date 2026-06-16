import { createContext, useContext, useState, useEffect } from 'react'
import api from '../api/axios'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'))
  const [guard, setGuard] = useState(() => localStorage.getItem('guard') || null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user))
      localStorage.setItem('guard', guard)
    } else {
      localStorage.removeItem('user')
      localStorage.removeItem('guard')
    }
  }, [user, guard])

  const login = async (endpoint, credentials) => {
    setLoading(true)
    try {
      const { data } = await api.post(endpoint, credentials)
      localStorage.setItem('token', data.data.token)
      const key = Object.keys(data.data).find(k => k !== 'token')
      setUser(data.data[key])
      const g = endpoint.includes('/admin/') ? 'admin' : endpoint.includes('/barber/') ? 'barber' : 'pelanggan'
      setGuard(g)
      return data
    } finally {
      setLoading(false)
    }
  }

  const register = async (payload) => {
    setLoading(true)
    try {
      const { data } = await api.post('/auth/register', payload)
      localStorage.setItem('token', data.data.token)
      setUser(data.data.pelanggan)
      setGuard('pelanggan')
      return data
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    try {
      const prefix = guard === 'admin' ? '/admin' : guard === 'barber' ? '/barber' : ''
      await api.post(prefix + '/auth/logout')
    } catch { /* ignore */ }
    localStorage.removeItem('token')
    setUser(null)
    setGuard(null)
  }

  return (
    <AuthContext.Provider value={{ user, guard, loading, login, register, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
