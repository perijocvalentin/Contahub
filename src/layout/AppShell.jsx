import { useState } from 'react';
import { AppBar, Toolbar, IconButton, Typography, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Box, useMediaQuery } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { NavLink, useLocation } from 'react-router-dom';
import { sideNavItems } from '../routes';

const drawerWidth = 240;

export default function AppShell({ children }) {
  const [open, setOpen] = useState(false);
  const mdUp = useMediaQuery('(min-width:900px)');
  const location = useLocation();

  const drawer = (
    <Box role="navigation" sx={{ width: drawerWidth }}>
      <List>
        {sideNavItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <ListItemButton
              key={item.path}
              component={NavLink}
              to={item.path}
              selected={active}
              onClick={() => setOpen(false)}
            >
              {item.icon && <ListItemIcon>{item.icon}</ListItemIcon>}
              <ListItemText primary={item.label || item.path} />
            </ListItemButton>
          );
        })}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="fixed" color="default" elevation={1}>
        <Toolbar>
          {!mdUp && (
            <IconButton edge="start" aria-label="menu" onClick={() => setOpen(true)}>
              <MenuIcon />
            </IconButton>
          )}
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            ContaHub
          </Typography>
        </Toolbar>
      </AppBar>

      {mdUp ? (
        <Drawer variant="permanent" open sx={{ width: drawerWidth, [`& .MuiDrawer-paper`]: { width: drawerWidth } }}>
          {drawer}
        </Drawer>
      ) : (
        <Drawer anchor="left" open={open} onClose={() => setOpen(false)}>
          {drawer}
        </Drawer>
      )}

      <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
        {children}
      </Box>
    </Box>
  );
}