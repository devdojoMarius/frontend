import { Navigate, Outlet } from 'react-router-dom';
import { CircularProgress } from '@mui/material';
import { ReactNode } from 'react';
import { useUser } from '../context/useUser';

export default function PublicRoute(): ReactNode {
  const { user, loading } = useUser();

  if (loading) {
    return <CircularProgress />;
  }

  return !user ? <Outlet /> : <Navigate to='/dashboard' replace />;
}
