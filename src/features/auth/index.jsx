import { Box, Button, Typography, Stack } from '@mui/material';

export default function Auth({ onLogin }) {
  return (
    <Box sx={{ p: 3 }}>
      <Stack spacing={2} alignItems="flex-start">
        <Typography variant="h5" sx={{ fontWeight: 700 }}>Welcome to ContaHub</Typography>
        <Typography color="text.secondary">Sign in to access your dashboard.</Typography>
        <Button variant="contained" onClick={onLogin}>Sign In</Button>
      </Stack>
    </Box>
  );
}