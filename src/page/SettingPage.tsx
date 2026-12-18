import { ReactNode } from 'react';
import { Box, Divider, Paper, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import BreadcrumbsNav from '../components/Navigation/BreadcrumbsNav';
import AppearanceOptions from '../components/Settings/AppearanceOptions.tsx';
import UserDetails from '../components/Settings/UserDetails.tsx';

export default function SettingsPage(): ReactNode {
  const { t } = useTranslation();

  return (
    <Stack spacing={3}>
      <BreadcrumbsNav
        items={[
          { label: t('dashboardPage.title'), href: '/dashboard' },
          { label: t('settings.title') },
        ]}
      />

      <Typography variant='h1'>{t('settings.title')}</Typography>

      <Divider />

      <Paper
        sx={{
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <Typography variant='h4'>{t('settings.profile.title')}</Typography>
        <Divider />
        <Box>
          <UserDetails />
        </Box>
      </Paper>

      <Divider />
      <Paper
        sx={{
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <Typography variant='h4'>{t('settings.appearance.title')}</Typography>
        <Divider />
        <Box>
          <AppearanceOptions />
        </Box>
      </Paper>

      <Divider />
    </Stack>
  );
}
