

import { Link as RouterLink, NavLink, Outlet, useNavigate } from 'react-router-dom'
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Navbar from './Navbar';
import { Footer } from './Footer';
export default function Layout() {

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 }, flex: 1 }}>
        <Outlet />
      </Container>
      <Footer />
    </Box>
  )
}
