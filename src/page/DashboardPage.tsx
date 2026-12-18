import { ReactNode } from 'react';
import {
  ContinueTaskCard,
  TaskProgressDashboard,
} from '../components/Dashboard';
import { Typography, Stack, Divider } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { UsersOnlineText } from '../components/Dashboard/UsersOnlineText';
import LanguageCards from '../components/Dashboard/LanguageCards';
import { useUser } from '../context/useUser';

export default function DashboardPage(): ReactNode {
  const { t } = useTranslation();
  const { user } = useUser();

  return (
    <Stack spacing={3}>
      <Typography variant='h1' gutterBottom>
        {t('dashboardPage.greeting', {
          name: user.name.split(' ')[1] ?? user.name,
        })}
      </Typography>

      <UsersOnlineText />

      <Divider />

      <TaskProgressDashboard />

      <ContinueTaskCard />

      <LanguageCards />
    </Stack>
  );
}
