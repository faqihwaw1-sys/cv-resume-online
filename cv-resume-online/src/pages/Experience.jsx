import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Box, Container, Tab, Tabs, Typography } from '@mui/material';

const tabs = [
  { label: 'Pendidikan', to: '/experience/pendidikan' },
  { label: 'Pengalaman Kerja', to: '/experience/pekerjaan' },
];

// Halaman induk (parent route) untuk /experience.
// Isi tab (child route) ditampilkan di posisi <Outlet />.
export default function Experience() {
  const { pathname } = useLocation();

  // Tab aktif mengikuti URL. Jika bukan /pekerjaan, anggap tab Pendidikan.
  const activeTab = pathname.startsWith('/experience/pekerjaan')
    ? '/experience/pekerjaan'
    : '/experience/pendidikan';

  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, md: 8 } }}>
      <Typography variant="h3" component="h1" sx={{ fontSize: { xs: '2rem', md: '2.75rem' }, mb: 3 }}>
        Pengalaman & Pendidikan
      </Typography>

      <Tabs value={activeTab} variant="scrollable" sx={{ mb: 4, borderBottom: 1, borderColor: 'divider' }}>
        {tabs.map((tab) => (
          <Tab key={tab.to} label={tab.label} value={tab.to} component={NavLink} to={tab.to} />
        ))}
      </Tabs>

      <Box>
        <Outlet />
      </Box>
    </Container>
  );
}
