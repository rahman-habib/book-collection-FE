import { Link as RouterLink, useNavigate } from 'react-router-dom'
import { Box, Paper, Typography, TextField, Button, Stack, Alert, Link } from '@mui/material'
import { useAuth } from '../context/AuthContext'
import { useState,useEffect } from 'react'

export default function Signup() {
  const { signup, login } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)

  const onChange = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    setLoading(true)
    try {
      await signup(form)
      try {
        await login(form.email, form.password)
        navigate('/books', { replace: true })
      } catch {
        navigate('/login', { replace: true })
      }
    } catch (e) {
      const apiErr =
        e.response?.data?.message ||
        e.response?.data?.error ||
        (Array.isArray(e.response?.data?.errors) && e.response.data.errors[0]?.msg) ||
        e.message ||
        'Signup failed'
      setErr(apiErr)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 3 }}>
      <Paper elevation={0} sx={{ p: { xs: 3, md: 5 }, width: '100%', maxWidth: 460, border: '1px solid', borderColor: 'divider' }}>
        <Typography variant="h4" gutterBottom>Create your account</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Start cataloguing books, authors and genres.
        </Typography>
        <form onSubmit={submit}>
          <Stack spacing={2}>
            {err && <Alert severity="error" data-testid="signup-error">{err}</Alert>}
            <TextField
              label="Firstname"
              fullWidth
              required
              value={form.fname}
              onChange={onChange('fname')}
              inputProps={{ 'data-testid': 'signup-fname-input' }}
            />
            <TextField
              label="Lastname"
              fullWidth
              required
              value={form.lname}
              onChange={onChange('lname')}
              inputProps={{ 'data-testid': 'signup-lname-input' }}
            />
            <TextField
              label="Fullname"
              fullWidth
              required
              value={form.fullname}
              onChange={onChange('fullname')}
              inputProps={{ 'data-testid': 'signup-fullname-input' }}
            />
            <TextField
              label="Email"
              type="email"
              fullWidth
              required
              value={form.email}
              onChange={onChange('email')}
              inputProps={{ 'data-testid': 'signup-email-input' }}
            />
            <TextField
              label="Password"
              type="password"
              fullWidth
              required
              value={form.password}
              onChange={onChange('password')}
              inputProps={{ 'data-testid': 'signup-password-input' }}
              helperText="At least 6 characters"
            />
            <Button
              type="submit"
              variant="contained"
              color="secondary"
              size="large"
              disabled={loading}
              data-testid="signup-submit-btn"
            >
              {loading ? 'Creating…' : 'Create account'}
            </Button>
          </Stack>
        </form>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 3 }}>
          Already have an account?{' '}
          <Link component={RouterLink} to="/login" color="secondary" data-testid="goto-login-link">
            Sign in
          </Link>
        </Typography>
      </Paper>
    </Box>
  )
}
