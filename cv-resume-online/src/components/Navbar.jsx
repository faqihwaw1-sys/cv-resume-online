import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Menu,
  MenuItem,
  Tooltip,
  Container,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { profile } from '../data/profile.js';

const links = [
  { label: 'Profil', to: '/' },
  { label: 'Pengalaman', to: '/experience' },
  { label: 'Portofolio', to: '/projects' },
  { label: 'Video Demo', to: '/demo' },
];

// Menu dianggap aktif jika URL sama persis, atau URL berada di bawahnya (child route)
const isActive = (pathname, to) =>
  to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`);

export default function Navbar({ mode, onToggleMode }) {
  const [anchorEl, setAnchorEl] = useState(null); // menu untuk layar kecil
  const { pathname } = useLocation();

  const closeMenu = () => setAnchorEl(null);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      enableColorOnDark
      sx={{
        bgcolor: 'background.paper',
        color: 'text.primary',
        borderBottom: 1,
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg" disableGutters sx={{ px: { xs: 1, sm: 2 } }}>
        <Toolbar disableGutters>
          <Typography
            variant="h6"
            component={NavLink}
            to="/"
            sx={{ flexGrow: 1, color: 'primary.main', textDecoration: 'none', fontWeight: 800, pl: 1 }}
          >
            {profile.name}
          </Typography>

          {/* Menu desktop */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5, mr: 1 }}>
            {links.map((link) => {
              const active = isActive(pathname, link.to);
              return (
                <Button
                  key={link.to}
                  component={NavLink}
                  to={link.to}
                  sx={{
                    borderRadius: 0,
                    px: 1.5,
                    borderBottom: 2,
                    borderColor: active ? 'primary.main' : 'transparent',
                    color: active ? 'primary.main' : 'text.primary',
                  }}
                >
                  {link.label}
                </Button>
              );
            })}
          </Box>

          {/* Tombol Dark / Light mode */}
          <Tooltip title={mode === 'light' ? 'Aktifkan mode gelap' : 'Aktifkan mode terang'}>
            <IconButton onClick={onToggleMode} color="inherit" aria-label="ganti tema">
              {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
            </IconButton>
          </Tooltip>

          {/* Menu mobile */}
          <IconButton
            color="inherit"
            aria-label="buka menu"
            onClick={(e) => setAnchorEl(e.currentTarget)}
            sx={{ display: { xs: 'inline-flex', md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={closeMenu}>
            {links.map((link) => (
              <MenuItem
                key={link.to}
                component={NavLink}
                to={link.to}
                selected={isActive(pathname, link.to)}
                onClick={closeMenu}
              >
                {link.label}
              </MenuItem>
            ))}
          </Menu>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
