
import { createTheme } from "@mui/material/styles";

// Warm, library-inspired theme: cream background, deep ink, terracotta accent
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1F2937', // deep ink
      contrastText: '#F6F2EA',
    },
    secondary: {
      main: '#B6532C', // terracotta accent
      contrastText: '#F6F2EA',
    },
    background: {
      default: '#F6F2EA',
      paper: '#FFFDF8',
    },
    text: {
      primary: '#1F2937',
      secondary: '#5B5247',
    },
    divider: '#E5DCC9',
  },
  typography: {
    fontFamily: '\"Outfit\", system-ui, -apple-system, sans-serif',
    h1: { fontFamily: '\"Fraunces\", Georgia, serif', fontWeight: 600 },
    h2: { fontFamily: '\"Fraunces\", Georgia, serif', fontWeight: 600 },
    h3: { fontFamily: '\"Fraunces\", Georgia, serif', fontWeight: 600 },
    h4: { fontFamily: '\"Fraunces\", Georgia, serif', fontWeight: 600, letterSpacing: '-0.01em' },
    h5: { fontFamily: '\"Fraunces\", Georgia, serif', fontWeight: 600 },
    h6: { fontFamily: '\"Outfit\", sans-serif', fontWeight: 600, letterSpacing: '0.02em' },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 10 },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 999, paddingInline: 18 },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: { backgroundColor: '#1F2937', color: '#F6F2EA' },
      },
    },
  },
})

export default theme
