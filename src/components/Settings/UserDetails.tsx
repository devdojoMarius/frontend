import React, { ReactNode } from 'react';
import { Box, Divider, Skeleton, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useUser } from '../../context/useUser';
import RelativeTime from '../RelativeTime';
import { ProfileVisibilitySetting } from './ProfileVisibilitySetting';
import { useSnackbar } from '../Snackbar';
import { AppAlertBox } from '../AppAlertBox';
import RoleTag from '../Users/RoleTag';

export default function UserDetails(): ReactNode {
  const { user, loading, toggleProfileVisibility } = useUser();
  const { addSnackbar } = useSnackbar();
  const { i18n, t } = useTranslation();

  return (
    <>
      {/* Content */}
      {loading || !user ? (
        <UserDetailsSkeleton />
      ) : (
        <Stack spacing={2}>
          <DetailRow
            label={t('settings.profile.name', { defaultValue: 'Name' })}
            value={user.name}
          />

          <DetailRow
            label={t('settings.profile.email', { defaultValue: 'Email' })}
            value={user.email}
          />

          <DetailRow
            label={t('settings.profile.role', { defaultValue: 'Role' })}
            value={<RoleTag role={user.role} />}
          />

          {user.lastLogin && (
            <DetailRow
              label={t('settings.profile.lastLogin', {
                defaultValue: 'Last login',
              })}
              value={
                <RelativeTime
                  timestamp={user.lastLogin}
                  locale={i18n.language}
                />
              }
            />
          )}

          <Divider />

          <ProfileVisibilitySetting
            value={user.profilePublic}
            onChange={() => {
              const wasPublic = user.profilePublic;

              toggleProfileVisibility()
                .then(() => {
                  addSnackbar(
                    <AppAlertBox
                      title={
                        wasPublic
                          ? t('settings.profile.privateOption')
                          : t('settings.profile.publicOption')
                      }
                    >
                      {wasPublic
                        ? 'Your profile is now private and will no longer appear in the scoreboard.'
                        : 'Your profile is now public and will appear in the scoreboard.'}
                    </AppAlertBox>,
                  );
                })
                .catch(() => {
                  addSnackbar(
                    <AppAlertBox severity='error' title='Update failed'>
                      {t('settings.profile.publicError')}
                    </AppAlertBox>,
                  );
                });
            }}
          />
        </Stack>
      )}
    </>
  );
}

/* ---------- Helper Components ---------- */

interface DetailRowProps {
  label: string;
  value: React.ReactNode;
}

function DetailRow({ label, value }: DetailRowProps): ReactNode {
  return (
    <Box display='flex' justifyContent='space-between' gap={2}>
      <Typography variant='body2' color='text.secondary'>
        {label}
      </Typography>

      <Typography
        variant='body2'
        fontWeight={500}
        textAlign='right'
        sx={{ maxWidth: 250 }}
      >
        {value}
      </Typography>
    </Box>
  );
}

function UserDetailsSkeleton(): ReactNode {
  return (
    <Stack spacing={2}>
      {[1, 2, 3, 4].map((i) => (
        <Box key={i} display='flex' justifyContent='space-between' gap={2}>
          <Skeleton width={80} height={20} />
          <Skeleton width={160} height={20} />
        </Box>
      ))}
    </Stack>
  );
}
