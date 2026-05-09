
import { useAuth } from '../context/AuthContext'
import {BrowserRouter,Routes,Route,useLocation}  from "react-router-dom"
import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({ children }) {
  const { token } = useAuth()
  const location = useLocation()
  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }
  return children
}
