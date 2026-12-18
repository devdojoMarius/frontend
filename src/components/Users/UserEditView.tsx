import {
  Box,
  Button,
  MenuItem,
  Paper,
  Skeleton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { ReactNode, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation, useQuery } from '@apollo/client';
import { useNavigate, useParams } from 'react-router-dom';

import BreadcrumbsNav from '../Navigation/BreadcrumbsNav';
import { useUser } from '../../context/useUser';
import { SnackbarBox, useSnackbar } from '../Snackbar';

import {
  GET_USER,
  UPDATE_USER_ROLE,
  GetUser,
  UserRoleVariables,
} from './UserOverview.graphql';
import { UserRole, UserRoles } from '../../types';

type UpdateUserRoleData = {
  updateUserRole: {
    id: string;
    name: string;
    role: UserRole;
  };
};

function UserEditSkeleton(): ReactNode {
  return (
    <Stack spacing={2}>
      <Skeleton variant='text' width={260} height={42} />
      <Skeleton variant='rounded' width='100%' height={56} />
      <Skeleton variant='rounded' width='100%' height={56} />
      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end', pt: 1 }}>
        <Skeleton variant='rounded' width={110} height={36} />
        <Skeleton variant='rounded' width={140} height={36} />
      </Box>
    </Stack>
  );
}

export function UserEditView(): ReactNode {
  const { t } = useTranslation();
  const { t: tt } = useTranslation(undefined, {
    keyPrefix: 'admin.userManagement.updateModal',
  });

  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { hasRole } = useUser();
  const { addSnackbar } = useSnackbar();

  const userId = id ?? '';

  // Breadcrumbs: same logic as overview, plus current page
  const breadcrumbsItems = useMemo(() => {
    const items = [
      {
        label: t('dashboardPage.title', { keyPrefix: '' }),
        href: '/dashboard',
      },
      {
        label: t('management.users.title'),
        href: '/p/users',
      },
      {
        label: tt('edit.title', { defaultValue: 'Edit user' }),
        href: `/p/users/${userId}`,
      },
    ];

    if (hasRole([UserRole.ADMIN])) {
      items.splice(1, 0, {
        label: t('admin.overview.title', { keyPrefix: '' }),
        href: '/p',
      });
    } else if (hasRole([UserRole.PROFESSOR])) {
      items.splice(1, 0, {
        label: t('professor.overview.title', { keyPrefix: '' }),
        href: '/p',
      });
    }

    return items;
  }, [t, tt, hasRole, userId]);

  // Load user
  const { data, loading, error } = useQuery<GetUser>(GET_USER, {
    variables: { userId },
    skip: !userId,
    fetchPolicy: 'cache-and-network',
  });

  const loadedUser = data?.user;

  // Local state
  const [role, setRole] = useState<UserRole | ''>('');
  const [initialRole, setInitialRole] = useState<UserRole | null>(null);

  useEffect(() => {
    if (loadedUser?.role) {
      setRole(loadedUser.role);
      setInitialRole(loadedUser.role);
    }
  }, [loadedUser?.role]);

  // Mutation
  const [updateRole, { loading: saving }] = useMutation<
    UpdateUserRoleData,
    UserRoleVariables
  >(UPDATE_USER_ROLE, {
    // keeps overview list in sync (works if operation name is "Users")
    refetchQueries: ['Users'],
  });

  // Show load error
  useEffect(() => {
    if (!error) return;
    addSnackbar(
      <SnackbarBox severity='error'>
        {tt('snackbar.error', { defaultValue: 'Error loading user.' })}
      </SnackbarBox>,
    );
  }, [error, addSnackbar, tt]);

  const roleUnchanged = initialRole !== null && role === initialRole;
  const roleUnchangedText = tt('snackbar.sameRoleError', {
    defaultValue: 'Role unchanged.',
  });

  const canSave =
    !!loadedUser &&
    role !== '' &&
    initialRole !== null &&
    role !== initialRole &&
    !saving;

  const handleSave = async (): Promise<void> => {
    if (!loadedUser) {
      addSnackbar(
        <SnackbarBox severity='error'>
          {tt('snackbar.updateError', { defaultValue: 'Update failed.' })}
        </SnackbarBox>,
      );
      return;
    }

    if (role === '') {
      addSnackbar(
        <SnackbarBox severity='error'>
          {tt('snackbar.selectionError', {
            defaultValue: 'Please select a role.',
          })}
        </SnackbarBox>,
      );
      return;
    }

    if (initialRole !== null && role === initialRole) {
      addSnackbar(
        <SnackbarBox severity='info'>
          {tt('snackbar.sameRoleError', { defaultValue: 'Role unchanged.' })}
        </SnackbarBox>,
      );
      return;
    }

    try {
      const res = await updateRole({
        variables: { id: loadedUser.id, role },
      });

      const newRole = res.data?.updateUserRole.role;

      addSnackbar(
        <SnackbarBox severity='success'>
          {tt('snackbar.updateSuccess', {
            role: newRole ?? role,
            defaultValue: 'Role updated.',
          })}
        </SnackbarBox>,
      );

      // prevent repeated saves unless user changes again
      setInitialRole(role);

      // optional: go back after save
      // navigate(-1);
    } catch {
      addSnackbar(
        <SnackbarBox severity='error'>
          {tt('snackbar.updateError', {
            role,
            defaultValue: 'Update failed.',
          })}
        </SnackbarBox>,
      );
    }
  };

  const handleCancel = (): void => {
    void navigate(-1);
  };

  return (
    <Stack spacing={3} sx={{ height: '100%', width: '100%' }}>
      <BreadcrumbsNav items={breadcrumbsItems} />

      <Typography variant='h1'>
        {tt('edit.title', { defaultValue: 'Edit user' })}
      </Typography>

      <Paper sx={{ p: 2 }}>
        {loading || !loadedUser ? (
          <UserEditSkeleton />
        ) : (
          <Stack spacing={2}>
            <Typography color='text.secondary'>
              {tt('edit.description', {
                defaultValue: 'Update user role.',
              })}
            </Typography>

            <TextField
              label={t('email')}
              variant='filled'
              value={loadedUser.email}
              fullWidth
              disabled
            />

            <TextField
              select
              label={t('role')}
              value={role}
              onChange={(e) => {
                setRole(e.target.value as UserRole);
              }}
              fullWidth
              disabled={saving}
              helperText={roleUnchanged ? roleUnchangedText : ' '}
            >
              {UserRoles.map((r) => (
                <MenuItem key={r} value={r}>
                  {t(`roles.${r.toLowerCase()}`)}
                </MenuItem>
              ))}
            </TextField>

            <Box
              sx={{
                display: 'flex',
                gap: 1,
                justifyContent: 'flex-end',
                pt: 1,
              }}
            >
              <Button onClick={handleCancel} disabled={saving}>
                {t('close', { defaultValue: 'Close' })}
              </Button>

              <Button
                variant='contained'
                onClick={() => {
                  void handleSave();
                }}
                disabled={!canSave}
              >
                {tt('edit.save', { defaultValue: 'Save' })}
              </Button>
            </Box>
          </Stack>
        )}
      </Paper>
    </Stack>
  );
}
