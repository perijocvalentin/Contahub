import { Card, CardContent, Stack, Typography, Box } from '@mui/material';

export default function StatCard({ title, value, delta, icon, color = 'primary' }) {
  return (
    <Card elevation={3} sx={{ borderRadius: 3 }}>
      <CardContent>
        <Stack direction="row" spacing={2} alignItems="flex-start" justifyContent="space-between">
          <Stack spacing={0.5}>
            <Typography variant="overline" color="text.secondary">{title}</Typography>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>{value}</Typography>
            {delta && (
              <Typography variant="body2" color={delta.startsWith('+') ? 'success.main' : 'error.main'}>
                {delta}
              </Typography>
            )}
          </Stack>
          {icon && (
            <Box sx={{ bgcolor: `${color}.light`, color: `${color}.dark`, p: 1.25, borderRadius: 2 }}>
              {icon}
            </Box>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}