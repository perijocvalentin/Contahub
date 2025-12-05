import { useEffect, useMemo, useState } from 'react';
import { Box, Stack, TextField, Button, Dialog, DialogTitle, DialogContent, DialogActions, Grid, InputAdornment } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import PageHeader from '../../components/PageHeader';
import { formatCurrency, formatDate } from '../../utils/format';
import { apiGet, apiPost } from '../../utils/api';

export default function Transactions() {
  const [rows, setRows] = useState([]);
  const [source, setSource] = useState('unknown');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState({ description: '', amount: '', currency: 'USD', created_at: new Date().toISOString() });

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const json = await apiGet('/api/transactions');
        if (!active) return;
        const items = Array.isArray(json.items) ? json.items : [];
        setRows(items.map((t) => ({
          id: t.id,
          description: t.description,
          amount: t.amount,
          currency: t.currency || 'USD',
          created_at: t.created_at,
        })));
        setSource(json.source || 'unknown');
      } catch {
        if (!active) return;
        setRows([]);
        setSource('unknown');
      }
    }
    load();
    return () => { active = false; };
  }, []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return rows;
    return rows.filter(r => (
      (r.description || '').toLowerCase().includes(term)
      || String(r.amount).includes(term)
      || (r.currency || '').toLowerCase().includes(term)
    ));
  }, [rows, q]);

  const columns = [
    { field: 'created_at', headerName: 'Date', flex: 1, minWidth: 140, valueFormatter: (params) => formatDate(params.value) },
    { field: 'description', headerName: 'Description', flex: 2, minWidth: 220 },
    {
      field: 'amount', headerName: 'Amount', flex: 1, minWidth: 140,
      valueGetter: (params) => ({ amount: params.row.amount, currency: params.row.currency }),
      valueFormatter: ({ value }) => formatCurrency(value.amount, value.currency),
      cellClassName: (params) => (params.row.amount < 0 ? 'amount-negative' : 'amount-positive'),
    },
  ];

  async function handleCreate() {
    const amountNum = Number(draft.amount);
    if (!draft.description || Number.isNaN(amountNum)) return;
    const payload = { description: draft.description, amount: amountNum, currency: draft.currency || 'USD', created_at: draft.created_at || new Date().toISOString() };
    try {
      const created = await apiPost('/api/transactions', payload);
      const item = created?.item || payload;
      const id = created?.item?.id || (rows.length ? Math.max(...rows.map(r => r.id)) + 1 : 1);
      setRows([{ ...item, id }, ...rows]);
    } catch {
      const id = rows.length ? Math.max(...rows.map(r => r.id)) + 1 : 1;
      setRows([{ ...payload, id }, ...rows]);
    }
    setOpen(false);
    setDraft({ description: '', amount: '', currency: 'USD', created_at: new Date().toISOString() });
  }

  return (
    <Box>
      <PageHeader
        title="Transactions"
        subtitle={`Source: ${source}`}
        action={<Button variant="contained" onClick={() => setOpen(true)}>Add Transaction</Button>}
      />

      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <TextField
          label="Search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Find by description, amount, currency"
          size="small"
        />
      </Stack>

      <Box sx={{ height: 420, '& .amount-negative': { color: 'error.main' }, '& .amount-positive': { color: 'success.main' } }}>
        <DataGrid
          rows={filtered}
          columns={columns}
          initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
          pageSizeOptions={[10, 25, 50]}
          disableRowSelectionOnClick
        />
      </Box>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>New Transaction</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid item xs={12}>
              <TextField label="Description" fullWidth value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Amount"
                fullWidth
                value={draft.amount}
                onChange={(e) => setDraft({ ...draft, amount: e.target.value })}
                InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField label="Currency" fullWidth value={draft.currency} onChange={(e) => setDraft({ ...draft, currency: e.target.value })} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleCreate}>Create</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
