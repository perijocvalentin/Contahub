import { Box, Grid, Paper, Typography, Divider, Button, Chip, Stack } from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import PageHeader from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ReceiptIcon from '@mui/icons-material/Receipt';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { apiGet } from '../../utils/api';

export default function Dashboard() {
  const [health, setHealth] = useState({ status: 'unknown', db: 'unknown' });
  const [txInfo, setTxInfo] = useState({ count: 0, source: 'unknown' });
  const [loading, setLoading] = useState(true);
  const [chart, setChart] = useState([]);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const hJson = await apiGet('/api/health');
        const tJson = await apiGet('/api/transactions');
        if (!active) return;
        setHealth(hJson);
        setTxInfo({ count: Array.isArray(tJson.items) ? tJson.items.length : 0, source: tJson.source });
        const byDay = {};
        for (const t of (tJson.items || [])) {
          const d = new Date(t.created_at);
          const key = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
          if (!byDay[key]) byDay[key] = { date: key, income: 0, expenses: 0 };
          if (t.amount >= 0) byDay[key].income += t.amount; else byDay[key].expenses += Math.abs(t.amount);
        }
        const series = Object.values(byDay).sort((a,b)=>a.date.localeCompare(b.date));
        setChart(series);
      } catch (e) {
        if (!active) return;
        setHealth({ status: 'error', db: 'down' });
        setTxInfo({ count: 0, source: 'unknown' });
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, []);

  return (
    <Box>
      <PageHeader
        title="Dashboard"
        subtitle="Overview of your finances"
        action={<Button variant="contained">New Transaction</Button>}
      />

      <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
        <Chip
          label={health.status === 'ok' ? `API: OK (DB ${health.db})` : `API: ${health.status || 'unknown'}`}
          color={health.status === 'ok' ? 'success' : 'warning'}
          size="small"
        />
        <Chip
          label={`Transactions: ${txInfo.count} (${txInfo.source})`}
          variant="outlined"
          size="small"
        />
        {loading && <Chip label="Loading…" size="small" />}
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Balance"
            value="$24,560"
            delta="+2.3%"
            icon={<DashboardIcon />}
            color="primary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Income"
            value="$8,240"
            delta="+4.1%"
            icon={<AttachMoneyIcon />}
            color="success"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Expenses"
            value="$5,120"
            delta="-1.2%"
            icon={<ReceiptIcon />}
            color="error"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Growth"
            value="12.5%"
            delta="+0.6%"
            icon={<TrendingUpIcon />}
            color="secondary"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>Income vs Expenses</Typography>
            <Divider sx={{ my: 2 }} />
            <Box sx={{ height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chart} margin={{ left: 8, right: 8 }}>
                  <defs>
                    <linearGradient id="income" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4caf50" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#4caf50" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="expenses" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f44336" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#f44336" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="income" stroke="#4caf50" fill="url(#income)" name="Income" />
                  <Area type="monotone" dataKey="expenses" stroke="#f44336" fill="url(#expenses)" name="Expenses" />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>Top Categories</Typography>
            <Divider sx={{ my: 2 }} />
            <Box sx={{ height: 300, bgcolor: 'action.hover', borderRadius: 2 }} />
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
