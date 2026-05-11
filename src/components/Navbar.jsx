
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

function Navbar() {
  const { user, isAdmin, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
 <AppBar position="sticky" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'rgba(255,255,255,0.08)' }}>
        <Toolbar sx={{display: 'flex', justifyContent: 'space-between'  }}>
          <Stack direction="row" alignItems="center" spacing={1.2} component={RouterLink} to="/books"
            sx={{ textDecoration: 'none', color: 'inherit' ,  justifyContent:"center" ,
              alignItems:'center'}} data-testid="brand-link">
            <MenuBookIcon sx={{ color: 'secondary.main' }} />
            <Typography variant="h6" sx={{ fontFamily: '"Fraunces", serif', letterSpacing: '-0.01em' , display: { xs: 'none', sm: 'block' } }}>
              Book Collection System
            </Typography>
          </Stack>
          <Stack direction="row"  sx={{ ml: 2, flexGrow: 1 , justifyContent: 'center' }}>
            {navItems.map((item) => (
              <Button
                key={item.to}
                component={NavLink}
                to={item.to}
                data-testid={`nav-${item.label.toLowerCase()}`}
                sx={{
                  color: 'inherit',
                  px: { xs: 1, sm: 2, md: 3,  },
                      // fontSize: { xs: '0.75rem', sm: '0.875rem' },

                  '&.active': {
                    backgroundColor: 'rgba(246,242,234,0.08)',
                  },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Stack>
          {user && (
            <Stack direction="row"  sx={{
              justifyContent:"center" ,
              alignItems:'center'
            }} spacing={1.5}>
              <Chip
                label={isAdmin ? 'Admin' : 'User'}
                color={isAdmin ? 'secondary' : 'default'}
                size="small"
                sx={{ fontWeight: 600 , display: { xs: 'none', sm: 'block' }}}
                data-testid="role-chip"
              />
              <Typography variant="body2" sx={{ opacity: 0.85 , display: { xs: 'none', sm: 'block' } }} data-testid="user-email">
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
  );
}
export default Navbar;
