import { useMemo, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline, Box, Typography } from '@mui/material';
import { getTheme } from './theme.js';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Experience from './pages/Experience.jsx';
import Education from './pages/experience/Education.jsx';
import Work from './pages/experience/Work.jsx';
import Projects from './pages/Projects.jsx';
import DemoVideo from './pages/DemoVideo.jsx';
import { profile } from './data/profile.js';

export default function App() {
  // State untuk mode tema: 'light' atau 'dark'
  const [mode, setMode] = useState('light');

  // Tema dibuat ulang hanya saat mode berubah
  const theme = useMemo(() => getTheme(mode), [mode]);

  const toggleMode = () => setMode((prev) => (prev === 'light' ? 'dark' : 'light'));

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar mode={mode} onToggleMode={toggleMode} />

        <Box component="main" sx={{ flexGrow: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            {/* Nested routes: Experience sebagai parent, Education dan Work sebagai child */}
            <Route path="/experience" element={<Experience />}>
              <Route index element={<Navigate to="/experience/pendidikan" replace />} />
              <Route path="pendidikan" element={<Education />} />
              <Route path="pekerjaan" element={<Work />} />
            </Route>
            <Route path="/projects" element={<Projects />} />
            <Route path="/demo" element={<DemoVideo />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Box>

        <Box component="footer" sx={{ py: 3, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} {profile.name}
          </Typography>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
