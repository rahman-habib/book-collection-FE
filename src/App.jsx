
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Books from './pages/Books.jsx'
import Authors from './pages/Authors.jsx'
import Genres from './pages/Genres.jsx'
import Layout from './components/Layout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import {BrowserRouter,Routes,Route,Navigate}  from "react-router-dom"

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<Navigate to="/books" replace />} />
        <Route path="/books" element={<Books />} />
        <Route path="/authors" element={<Authors />} />
        <Route path="/genres" element={<Genres />} />
      </Route>
      <Route path="*" element={<Navigate to="/books" replace />} />
    </Routes>
  )
}
