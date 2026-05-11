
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
          id: decoded.id,
          email: decoded.email,
          role: decoded.role || (decoded.isAdmin ? 'admin' : 'user'),
          username: decoded.username,
        }
        console.log("user :", u)

        setUser(u)
        localStorage.setItem('user', JSON.stringify(u))
      }
    }
  }, [token, user])
  console.log("user :", user)

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password })
    const jwtToken = data.token || data.accessToken
    if (!jwtToken) throw new Error('No token returned from /auth/login')
    localStorage.setItem('token', jwtToken)
    setToken(jwtToken)
    const decoded = decodeJwt(jwtToken) || {}
    console.log("decoded :", decoded)
    const userData = data.user || {
      id: decoded.id,
      email: email,
      role: decoded.role,
    }
    console.log("user :", userData)
    localStorage.setItem('user', JSON.stringify(userData))
    setUser(userData)
    return userData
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
