
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom'
import {
  Box, Paper, Typography, TextField, Button, Stack, Alert, Link, Divider,
} from '@mui/material'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import { useAuth } from '../context/AuthContext'
import { useState ,useEffect} from 'react'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/books'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    setLoading(true)
    try {
      await login(email, password)
      navigate(from, { replace: true })
    } catch (e) {
      setErr(e.response?.data?.message || e.response?.data?.error || e.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box sx={{
      minHeight: '100vh',
      display: 'grid',
      gridTemplateColumns: { xs: '1fr', md: '1.1fr 1fr' },
    }}>
      <Box sx={{
        display: { xs: 'none', md: 'flex' },
        flexDirection: 'column',
        justifyContent: 'space-between',
        p: 8,
        bgcolor: 'primary.main',
        color: 'primary.contrastText',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <Stack direction="row" spacing={1.2} sx={{
              alignItems:'center'
            }}>
          <MenuBookIcon sx={{ color: 'secondary.main' }} />
          <Typography variant="h6" sx={{ fontFamily: '"Fraunces", serif' }}>Book Collection Management System</Typography>
        </Stack>
        <Box>
          <Typography variant="h2" sx={{ fontSize: { md: '3.4rem' }, lineHeight: 1.05 }}>
            A quiet shelf for every <em style={{ color: '#E0A076', fontStyle: 'italic' }}>story</em> you keep.
          </Typography>
          <Typography sx={{ mt: 3, opacity: 0.75, maxWidth: 460 }}>
            Catalogue books, authors and genres with role-based control. Built on Express, MongoDB, and JWT.
          </Typography>
        </Box>
        <Typography variant="caption" sx={{ opacity: 0.5 }}>v1.0 · Book Collection API</Typography>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', p: { xs: 3, md: 6 } }}>
        <Paper elevation={0} sx={{ p: { xs: 3, md: 5 }, width: '100%', maxWidth: 440, border: '1px solid', borderColor: 'divider' }}>
          <Typography variant="h4" gutterBottom>Welcome back</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Sign in to manage your collection.
          </Typography>
          <form onSubmit={submit}>
            <Stack spacing={2}>
              {err && <Alert severity="error" data-testid="login-error">{err}</Alert>}
              <TextField
                label="Email"
                type="email"
                fullWidth
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                inputProps={{ 'data-testid': 'login-email-input' }}
              />
              <TextField
                label="Password"
                type="password"
                fullWidth
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                inputProps={{ 'data-testid': 'login-password-input' }}
              />
              <Button
                type="submit"
                variant="contained"
                color="secondary"
                size="large"
                disabled={loading}
                data-testid="login-submit-btn"
              >
                {loading ? 'Signing in…' : 'Sign in'}
              </Button>
            </Stack>
          </form>
          <Divider sx={{ my: 3 }} />
          <Typography variant="body2" color="text.secondary">
            New here?{' '}
            <Link component={RouterLink} to="/signup" color="secondary" data-testid="goto-signup-link">
              Create an account
            </Link>
          </Typography>
        </Paper>
      </Box>
    </Box>
  )
}