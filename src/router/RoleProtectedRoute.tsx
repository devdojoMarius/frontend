import { Box } from '@mui/material';
import { ReactNode } from 'react';
import { Outlet } from 'react-router-dom';
import { AccessDeniedPage } from '../page';
import { UserRole } from '../types';
import { useUser } from '../context/useUser';
import BoxLoader from '../components/BoxLoader';

interface RoleProtectedRouteProps {
  requiredRoles: UserRole[];
}

export default function RoleProtectedRoute({
  requiredRoles,
}: RoleProtectedRouteProps): ReactNode {
  const { user, loading } = useUser();

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyItems: 'center',
          flexDirection: 'column',
          width: '100%',
          height: '100%',
        }}
      >
        <BoxLoader />
      </Box>
    );
  }

  if (!user || !requiredRoles.includes(user.role)) {
    return <AccessDeniedPage />;
  }

  return <Outlet />;
}
