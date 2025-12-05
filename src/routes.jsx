import { lazy, Suspense } from 'react';
import { Navigate, Route, Outlet } from 'react-router-dom';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ReceiptIcon from '@mui/icons-material/Receipt';
// ... import icons you show in the drawer

// Lazy pages (code-splitting)
const Dashboard = lazy(() => import('./features/dashboard'));
const Transactions = lazy(() => import('./features/transactions'));
const Invoices = lazy(() => import('./features/invoices'));
const Expenses = lazy(() => import('./features/expenses'));
const Clients = lazy(() => import('./features/clients'));
const Reports = lazy(() => import('./features/reports'));
const Tax = lazy(() => import('./features/tax'));
const Settings = lazy(() => import('./features/settings'));
const ExportData = lazy(() => import('./features/export'));
const Auth = lazy(() => import('./features/auth'));

// Optional: simple auth gate wrapper
export function RequireAuth({ isAuthenticated }) {
  return isAuthenticated ? <Suspense fallback={null}><Outlet /></Suspense> : <Navigate to="/login" replace />;
}

// Route config with metadata (label, icon, private)
export const routes = [
  { path: '/', element: <Dashboard />, label: 'Dashboard', icon: <DashboardIcon />, private: true },
  { path: '/transactions', element: <Transactions />, label: 'Transactions', icon: <AttachMoneyIcon />, private: true },
  { path: '/invoices', element: <Invoices />, label: 'Invoices', icon: <ReceiptIcon />, private: true },
  { path: '/expenses', element: <Expenses />, label: 'Expenses', private: true },
  { path: '/clients', element: <Clients />, private: true },
  { path: '/reports', element: <Reports />, private: true },
  { path: '/tax', element: <Tax />, private: true },
  { path: '/settings', element: <Settings />, private: true },
  { path: '/export', element: <ExportData />, private: true },
  { path: '/login', element: <Auth />, private: false },
  { path: '*', element: <Navigate to="/" replace /> },
];

// Helper to render routes recursively
export function renderRoutes(config) {
  return config.map((r, i) => (
    <Route key={i} path={r.path} element={r.element}>
      {r.children ? renderRoutes(r.children) : null}
    </Route>
  ));
}

// Sidebar items derived from route metadata
export const sideNavItems = routes.filter(r => r.label && r.private);