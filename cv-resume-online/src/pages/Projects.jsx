import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  Typography,
} from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import CallSplitIcon from '@mui/icons-material/CallSplit';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import useGithubRepos from '../hooks/useGithubRepos.js';

// Ganti username GitHub di sini bila ingin memakai repositori sendiri
const GITHUB_USERNAME = 'octocat';

export default function Projects() {
  // Data diambil lewat custom hook, jadi komponen ini fokus ke tampilan
  const { repos, loading, error } = useGithubRepos(GITHUB_USERNAME, 6);
  const [language, setLanguage] = useState('Semua');

  // Daftar bahasa unik untuk filter. Repo tanpa bahasa masuk ke "Lainnya".
  const languages = ['Semua', ...new Set(repos.map((repo) => repo.language || 'Lainnya'))];

  const filteredRepos =
    language === 'Semua'
      ? repos
      : repos.filter((repo) => (repo.language || 'Lainnya') === language);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 8 } }}>
      <Typography variant="h3" component="h1" sx={{ fontSize: { xs: '2rem', md: '2.75rem' }, mb: 1 }}>
        Portofolio
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Repositori diambil langsung dari GitHub ({GITHUB_USERNAME}).
      </Typography>

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress aria-label="Memuat repositori" />
        </Box>
      )}

      {error && <Alert severity="error">{error}. Muat ulang halaman untuk mencoba lagi.</Alert>}

      {!loading && !error && (
        <>
          {/* Filter bahasa pemrograman */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
            {languages.map((lang) => (
              <Chip
                key={lang}
                label={lang}
                clickable
                color={language === lang ? 'primary' : 'default'}
                variant={language === lang ? 'filled' : 'outlined'}
                onClick={() => setLanguage(lang)}
              />
            ))}
          </Box>

          {filteredRepos.length === 0 ? (
            <Alert severity="info">Belum ada repositori untuk bahasa ini.</Alert>
          ) : (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                gap: 3,
              }}
            >
              {filteredRepos.map((repo) => (
                <Card key={repo.id} variant="outlined" sx={{ display: 'flex', flexDirection: 'column' }}>
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" component="h2" sx={{ wordBreak: 'break-word' }}>
                      {repo.name}
                    </Typography>
                    <Typography color="text.secondary" sx={{ mt: 1, mb: 2, lineHeight: 1.7 }}>
                      {repo.description || 'Tidak ada deskripsi.'}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1.5 }}>
                      <Chip size="small" color="secondary" variant="outlined" label={repo.language || 'Lainnya'} />
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}>
                        <StarIcon fontSize="small" />
                        <Typography variant="body2">{repo.stargazers_count}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}>
                        <CallSplitIcon fontSize="small" />
                        <Typography variant="body2">{repo.forks_count}</Typography>
                      </Box>
                    </Box>
                  </CardContent>
                  <CardActions sx={{ px: 2, pb: 2 }}>
                    <Button
                      size="small"
                      endIcon={<OpenInNewIcon />}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Buka di GitHub
                    </Button>
                  </CardActions>
                </Card>
              ))}
            </Box>
          )}
        </>
      )}
    </Container>
  );
}
