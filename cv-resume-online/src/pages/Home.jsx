import { Link as RouterLink } from 'react-router-dom';
import { Avatar, Box, Button, Chip, Container, IconButton, Typography } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { profile } from '../data/profile.js';

export default function Home() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 5, md: 10 } }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'auto 1fr' },
          gap: { xs: 4, md: 8 },
          alignItems: 'center',
        }}
      >
        {/* Avatar placeholder. Ganti dengan foto: <Avatar src="/foto.jpg" /> */}
        <Avatar
          sx={{
            width: { xs: 140, md: 220 },
            height: { xs: 140, md: 220 },
            fontSize: { xs: 48, md: 80 },
            fontWeight: 800,
            bgcolor: 'primary.main',
            color: 'primary.contrastText',
            border: 6,
            borderColor: 'secondary.main',
          }}
        >
          {profile.initials}
        </Avatar>

        <Box>
          <Typography
            variant="h2"
            component="h1"
            sx={{ fontSize: { xs: '2.5rem', md: '4rem' }, lineHeight: 1.05 }}
          >
            {profile.name}
          </Typography>

          <Typography variant="h6" color="primary" sx={{ mt: 1.5 }}>
            {profile.role}
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 2, maxWidth: 640, lineHeight: 1.8 }}>
            {profile.summary}
          </Typography>

          {/* Tombol kontak */}
          <Box sx={{ mt: 3, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.5 }}>
            <Button
              variant="contained"
              size="large"
              startIcon={<EmailIcon />}
              href={`mailto:${profile.contact.email}`}
            >
              Hubungi Saya
            </Button>
            <Button variant="outlined" size="large" component={RouterLink} to="/projects">
              Lihat Portofolio
            </Button>
            <IconButton
              aria-label="GitHub"
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon />
            </IconButton>
            <IconButton
              aria-label="LinkedIn"
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon />
            </IconButton>
          </Box>
        </Box>
      </Box>

      {/* Keahlian utama */}
      <Box sx={{ mt: { xs: 6, md: 10 } }}>
        <Typography variant="h5" component="h2" sx={{ mb: 2 }}>
          Keahlian Utama
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {profile.skills.map((skill) => (
            <Chip key={skill} label={skill} color="primary" variant="outlined" />
          ))}
        </Box>
      </Box>
    </Container>
  );
}
