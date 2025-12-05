import { Suspense } from 'react';
import { BrowserRouter, Routes } from 'react-router-dom';
import { routes, renderRoutes } from './routes';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme';
import AppShell from './layout/AppShell';

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <AppShell>
          <Suspense fallback={/* a loader (e.g., <LinearProgress />) */ null}>
            <Routes>
              {renderRoutes(routes)}
            </Routes>
          </Suspense>
        </AppShell>
      </BrowserRouter>
    </ThemeProvider>
  );
}
