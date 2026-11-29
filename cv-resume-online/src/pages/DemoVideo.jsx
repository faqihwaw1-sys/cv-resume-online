import {
  Box,
  Card,
  CardContent,
  Container,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

// Ganti dengan ID video YouTube demo Anda
// (contoh: dari https://www.youtube.com/watch?v=ABC123 maka ID-nya "ABC123")
const VIDEO_ID = 'M7lc1UVf-VE';

const technicalPoints = [
  {
    title: 'React + Vite',
    detail: 'Aplikasi single page dengan komponen terpisah di folder src/pages/.',
  },
  {
    title: 'Material UI',
    detail: 'Seluruh antarmuka memakai komponen MUI yang responsif (Container, Card, Chip, AppBar).',
  },
  {
    title: 'react-router-dom',
    detail: 'Navigasi antarhalaman lewat Routes dan NavLink tanpa reload.',
  },
  {
    title: 'useState dan useEffect',
    detail: 'Mengambil data repositori dari GitHub REST API, lengkap dengan loading, error, dan filter bahasa.',
  },
  {
    title: 'Custom Hook useGithubRepos',
    detail: 'Logika fetch GitHub dipisah ke src/hooks/useGithubRepos.js agar halaman Projects fokus ke tampilan.',
  },
  {
    title: 'Nested Routes',
    detail: 'Halaman /experience adalah parent route dengan child /pendidikan dan /pekerjaan, ditampilkan lewat Outlet.',
  },
  {
    title: 'ThemeProvider',
    detail: 'Toggle Dark / Light Mode di AppBar: state mode disimpan di App.jsx, tema dibuat ulang dengan useMemo.',
  },
];

export default function DemoVideo() {
  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, md: 8 } }}>
      <Typography variant="h3" component="h1" sx={{ fontSize: { xs: '2rem', md: '2.75rem' }, mb: 4 }}>
        Video Demo
      </Typography>

      {/* Wadah video responsif: rasio 16:9 mengikuti lebar layar */}
      <Box
        sx={{
          width: '100%',
          aspectRatio: '16 / 9',
          borderRadius: 2,
          overflow: 'hidden',
          bgcolor: 'common.black',
          border: 1,
          borderColor: 'divider',
        }}
      >
        <iframe
          src={`https://www.youtube.com/embed/${VIDEO_ID}`}
          title="Video penjelasan aplikasi CV Online"
          width="100%"
          height="100%"
          style={{ border: 0, display: 'block' }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </Box>

      <Card variant="outlined" sx={{ mt: 4 }}>
        <CardContent>
          <Typography variant="h5" component="h2" sx={{ mb: 1 }}>
            Ringkasan Teknis Aplikasi
          </Typography>
          <List disablePadding>
            {technicalPoints.map((point) => (
              <ListItem key={point.title} alignItems="flex-start" disableGutters>
                <ListItemIcon sx={{ minWidth: 40, mt: 0.5, color: 'primary.main' }}>
                  <CheckCircleIcon />
                </ListItemIcon>
                <ListItemText
                  primary={<Typography sx={{ fontWeight: 700 }}>{point.title}</Typography>}
                  secondary={point.detail}
                />
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>
    </Container>
  );
}
