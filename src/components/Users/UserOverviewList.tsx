import {
  Box,
  ButtonBase,
  Chip,
  Divider,
  List,
  ListItemButton,
  Skeleton,
  Tooltip,
  Typography,
} from '@mui/material';
import { ReactNode, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@apollo/client';
import { useNavigate } from 'react-router-dom';

import { GET_USERS, UserData } from './UserOverview.graphql';
import { GraphQLErrorHandler } from '../GraphQLErrorHandler';
import { UserRole, UserRoles } from '../../types';
import RoleTag from './RoleTag';

const USER_GRID_COLUMNS = '140px 170px 1fr 1fr';

interface UserManagementOverviewListProps {
  searchTerm: string;
}

function UserListSkeleton(): ReactNode {
  return (
    <>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: USER_GRID_COLUMNS,
          px: 2,
          py: 1,
          borderBottom: 1,
          borderColor: 'divider',
          gap: 2,
        }}
      >
        <Skeleton width={80} />
        <Skeleton width={80} />
        <Skeleton width={120} />
        <Skeleton width={120} />
      </Box>

      <List disablePadding>
        {Array.from({ length: 8 }).map((_, i) => (
          <Box key={i} sx={{ px: 2 }}>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: USER_GRID_COLUMNS,
                py: 1,
                gap: 2,
                alignItems: 'center',
                borderBottom: 1,
                borderColor: 'divider',
              }}
            >
              <Skeleton variant='rounded' width={92} height={24} />
              <Skeleton variant='rounded' width={110} height={28} />
              <Skeleton width='60%' />
              <Skeleton width='75%' />
            </Box>
          </Box>
        ))}
      </List>
    </>
  );
}

// @ts-expect-error filtered users type mismatch with JSX return
export function UserOverviewList({
  searchTerm,
}: UserManagementOverviewListProps): ReactNode {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const { data, loading, error } = useQuery<UserData>(GET_USERS);

  // Multi-select role filter (chip toggle)
  const [selectedRoles, setSelectedRoles] = useState<UserRole[]>([]);

  const filteredUsers = useMemo(() => {
    const all = data?.users ?? [];
    const q = searchTerm.toLowerCase().trim();

    return all
      .filter((u) => {
        if (selectedRoles.length > 0 && !selectedRoles.includes(u.role)) {
          return false;
        }

        if (!q) return true;

        return (
          u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => Number(b.active) - Number(a.active));
  }, [data?.users, searchTerm, selectedRoles]);

  const toggleRole = (role: UserRole): void => {
    setSelectedRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role],
    );
  };

  const clearRoles = (): void => {
    setSelectedRoles([]);
  };

  if (loading) return <UserListSkeleton />;
  if (error) return <GraphQLErrorHandler error={error} />;

  // @ts-expect-error filtered users type mismatch with JSX return
  return (
    <>
      {/* Role filter chips (like difficulty filter style) */}
      <Box
        sx={{
          px: 2,
          py: 1,
          display: 'flex',
          gap: 1,
          flexWrap: 'wrap',
          alignItems: 'center',
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Typography variant='subtitle2' color='text.secondary' sx={{ mr: 1 }}>
          {t('management.users.table.role')}
        </Typography>

        {UserRoles.map((r) => (
          <Chip
            key={r}
            label={t(`roles.${r.toLowerCase()}`)}
            size='small'
            clickable
            color={selectedRoles.includes(r) ? 'primary' : 'default'}
            variant={selectedRoles.includes(r) ? 'filled' : 'outlined'}
            onClick={() => {
              toggleRole(r);
            }}
          />
        ))}

        {selectedRoles.length > 0 && (
          <Chip
            label={t('common.clear', { defaultValue: 'Clear' })}
            size='small'
            clickable
            variant='outlined'
            onClick={clearRoles}
            sx={{ ml: 'auto' }}
          />
        )}
      </Box>

      {/* Header */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: USER_GRID_COLUMNS,
          px: 2,
          py: 1,
          borderBottom: 1,
          borderColor: 'divider',
          gap: 2,
        }}
      >
        <Typography variant='subtitle2' color='text.secondary'>
          {t('management.users.table.active')}
        </Typography>

        <Typography variant='subtitle2' color='text.secondary'>
          {t('management.users.table.role')}
        </Typography>

        <Typography variant='subtitle2' color='text.secondary'>
          {t('management.users.table.username')}
        </Typography>

        <Typography variant='subtitle2' color='text.secondary'>
          {t('management.users.table.email')}
        </Typography>
      </Box>

      {/* Empty state */}
      {filteredUsers.length === 0 ? (
        <Box sx={{ py: 4, textAlign: 'center' }}>
          <Typography color='text.secondary'>
            {t('management.users.noUsers', {
              defaultValue: 'No matching users.',
            })}
          </Typography>
        </Box>
      ) : (
        <List disablePadding>
          {filteredUsers.map((user, index) => (
            <div key={user.id}>
              <ButtonBase
                sx={{ width: '100%', display: 'block', textAlign: 'inherit' }}
                focusRipple
                onClick={() => {
                  void navigate(`/p/users/${user.id}`);
                }}
              >
                <ListItemButton
                  dense
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: USER_GRID_COLUMNS,
                    px: 2,
                    py: 0.75,
                    gap: 2,
                    alignItems: 'center',
                    opacity: user.active ? 1 : 0.65,
                    '&:hover': { backgroundColor: 'action.hover' },
                    '&:focus-visible': {
                      outline: '2px solid',
                      outlineColor: 'primary.main',
                    },
                  }}
                >
                  {/* Active */}
                  <Tooltip
                    title={
                      user.active
                        ? t('management.users.table.active')
                        : t('management.users.table.inactive')
                    }
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 0.75,
                      }}
                    >
                      <Box
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          backgroundColor: user.active ? '#2e7d32' : '#bdbdbd',
                          flexShrink: 0,
                        }}
                      />
                      <Typography
                        variant='body2'
                        color={user.active ? 'text.primary' : 'text.disabled'}
                        sx={{ fontWeight: 500 }}
                      >
                        {user.active
                          ? t('management.users.table.active')
                          : t('management.users.table.inactive')}
                      </Typography>
                    </Box>
                  </Tooltip>

                  {/* Role */}
                  <Box>
                    <RoleTag role={user.role} />
                  </Box>

                  {/* Name */}
                  <Box>
                    <Typography variant='body2' fontWeight={700}>
                      {user.name}
                    </Typography>
                  </Box>

                  {/* Email */}
                  <Box>
                    <Typography variant='body2' color='text.secondary'>
                      {user.email}
                    </Typography>
                  </Box>
                </ListItemButton>
              </ButtonBase>

              {index < filteredUsers.length - 1 && <Divider />}
            </div>
          ))}
        </List>
      )}
    </>
  );
}
