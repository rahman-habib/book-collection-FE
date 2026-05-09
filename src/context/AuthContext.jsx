
import api from '../api/axios'
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const AuthContext = createContext(null)

function decodeJwt(token) {
  try {
    const payload = token.split('.')[1]
    return JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')))
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('user')
    return raw ? JSON.parse(raw) : null
  })
  const [token, setToken] = useState(() => localStorage.getItem('token'))

  useEffect(() => {
    if (token && !user) {
      const decoded = decodeJwt(token)
      if (decoded) {
        const u = {
          id: decoded.id || decoded._id || decoded.sub,
          email: decoded.email,
          role: decoded.role || (decoded.isAdmin ? 'admin' : 'user'),
          username: decoded.username,
        }
        setUser(u)
        localStorage.setItem('user', JSON.stringify(u))
      }
    }
  }, [token, user])

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password })
    const tk = data.token || data.accessToken
    if (!tk) throw new Error('No token returned from /auth/login')
    localStorage.setItem('token', tk)
    setToken(tk)
    const decoded = decodeJwt(tk) || {}
    const u = data.user || {
      id: decoded.id || decoded._id || decoded.sub,
      email: decoded.email || email,
      role: decoded.role || (decoded.isAdmin ? 'admin' : 'user'),
      username: decoded.username,
    }
    localStorage.setItem('user', JSON.stringify(u))
    setUser(u)
    return u
  }

  const signup = async (payload) => {
    const { data } = await api.post('/auth/signup', payload)
    return data
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setToken(null)
    setUser(null)
  }

  const isAdmin = user?.role === 'admin' || user?.isAdmin === true

  return (
    <AuthContext.Provider value={{ user, token, isAdmin, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
