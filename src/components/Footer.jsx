import React from 'react'
import { Box, Container, Typography, Stack, Link } from '@mui/material'
export const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        mt: 6,
        py: 3,
        borderTop: '1px solid',
        borderColor: 'divider',
        bgcolor: 'background.default',
      }}
    >
      <Container maxWidth="lg">
        
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
        >
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ textAlign: { xs: 'center', sm: 'left' } }}
          >
            Built with React · Vite · Material UI — Book Collection Manager
          </Typography>

          <Stack direction="row" spacing={2}>
            <Link href="/" underline="hover" color="text.secondary">
              Home
            </Link>
            <Link href="/books" underline="hover" color="text.secondary">
              Books
            </Link>
            <Link href="/genres" underline="hover" color="text.secondary">
              Genres
            </Link>
          </Stack>
        </Stack>

=        <Typography
          variant="caption"
          color="text.secondary"
          sx={{
            display: 'block',
            mt: 2,
            textAlign: 'center',
          }}
        >
          © {new Date().getFullYear()} Book Collection Manager. All rights reserved.
        </Typography>

      </Container>
    </Box>
  )
}