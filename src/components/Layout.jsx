
import MenuBookIcon from '@mui/icons-material/MenuBook'
import LogoutIcon from '@mui/icons-material/Logout'
import { Link as RouterLink, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import {Button,Stack,Chip} from '@mui/material';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import AdbIcon from '@mui/icons-material/Adb';
const navItems = [
  { to: '/books', label: 'Books' },
  { to: '/authors', label: 'Authors' },
  { to: '/genres', label: 'Genres' },
]

export default function Layout() {
  const { user, isAdmin, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="sticky" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'rgba(255,255,255,0.08)' }}>
        <Toolbar sx={{ gap: 3 }}>
          <Stack direction="row" alignItems="center" spacing={1.2} component={RouterLink} to="/books"
            sx={{ textDecoration: 'none', color: 'inherit' }} data-testid="brand-link">
            <MenuBookIcon sx={{ color: 'secondary.main' }} />
            <Typography variant="h6" sx={{ fontFamily: '"Fraunces", serif', letterSpacing: '-0.01em' }}>
              Book Collection System
            </Typography>
          </Stack>
          <Stack direction="row" spacing={0.5} sx={{ ml: 2, flexGrow: 1 }}>
            {navItems.map((it) => (
              <Button
                key={it.to}
                component={NavLink}
                to={it.to}
                data-testid={`nav-${it.label.toLowerCase()}`}
                sx={{
                  color: 'inherit',
                  px: 2,
                  '&.active': {
                    backgroundColor: 'rgba(246,242,234,0.08)',
                  },
                }}
              >
                {it.label}
              </Button>
            ))}
          </Stack>
          {user && (
            <Stack direction="row" alignItems="center" spacing={1.5}>
              <Chip
                label={isAdmin ? 'Admin' : 'User'}
                color={isAdmin ? 'secondary' : 'default'}
                size="small"
                sx={{ fontWeight: 600 }}
                data-testid="role-chip"
              />
              <Typography variant="body2" sx={{ opacity: 0.85 }} data-testid="user-email">
                {user.email}
              </Typography>
              <Tooltip title="Sign out">
                <IconButton onClick={handleLogout} sx={{ color: 'inherit' }} data-testid="logout-btn">
                  <LogoutIcon />
                </IconButton>
              </Tooltip>
            </Stack>
          )}
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 }, flex: 1 }}>
        <Outlet />
      </Container>
      <Box component="footer" sx={{ py: 3, textAlign: 'center', color: 'text.secondary', fontSize: 13 }}>
        Built with React · Vite · Material UI — Book Collection Manager
      </Box>
    </Box>
  )
}
