import { ReactNode } from 'react';
import Login from '../components/Account/Login';
import { Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/useUser';
export default function LoginPage(): ReactNode {
  const { reload } = useUser();
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
      }}
    >
      <Login
        onLoginSuccess={() => {
          reload()
            .then(() => {
              void navigate('/dashboard');
            })
            .catch(() => {
              /* noop */
            });
        }}
      />
    </Box>
  );
}
