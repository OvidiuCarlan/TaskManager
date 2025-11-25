import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container, Box } from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { GlobalStateProvider } from './GlobalStateAssessment';
import HomePage from './pages/HomePage';
import TodoPage from './pages/ToDoPage';
import AboutPage from './pages/AboutPage';

const theme = createTheme({
  palette: {
    primary: {
      main: '#6366f1',
    },
    secondary: {
      main: '#8b5cf6',
    },
  },
});

function Navigation() {
  const location = useLocation();

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          TaskManager
        </Typography>
        <Button
          color="inherit"
          component={Link}
          to="/"
          sx={{ backgroundColor: location.pathname === '/' ? 'rgba(255,255,255,0.1)' : 'transparent' }}
        >
          Home
        </Button>
        <Button
          color="inherit"
          component={Link}
          to="/todos"
          sx={{ backgroundColor: location.pathname === '/todos' ? 'rgba(255,255,255,0.1)' : 'transparent' }}
        >
          My Tasks
        </Button>
        <Button
          color="inherit"
          component={Link}
          to="/about"
          sx={{ backgroundColor: location.pathname === '/about' ? 'rgba(255,255,255,0.1)' : 'transparent' }}
        >
          About
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStateProvider>
        <Router>
          <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5', width: '100vw', overflow: 'hidden' }}>
            <Navigation />
              <Box sx={{ py: 4, px: 3, width: '100%' }}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/todos" element={<TodoPage />} />
                  <Route path="/about" element={<AboutPage />} />
                </Routes>
              </Box>
          </Box>
        </Router>
      </GlobalStateProvider>
    </ThemeProvider>
  );
}