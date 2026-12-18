import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Stack, Typography } from '@mui/material';
import BreadcrumbsNav from '../components/Navigation/BreadcrumbsNav';
import LanguageTabs from '../components/Code/LanguageTabs';
import ScoreboardOverview from '../components/Scoreboard/ScoreboardOverview';
import ScorebaordLeaderboard from '../components/Scoreboard/ScorebaordLeaderboard';
import { useUser } from '../context/useUser';
import { AppAlertBox } from '../components/AppAlertBox';

export default function ScoreboardPage(): ReactNode {
  const { t } = useTranslation();
  const { user } = useUser();

  return (
    <Stack spacing={3}>
      <BreadcrumbsNav
        items={[
          { label: t('dashboardPage.title'), href: '/dashboard' },
          { label: t('scoreboard.title') },
        ]}
      />

      <Typography variant='h1'>{t('scoreboard.title')}</Typography>

      {!user?.profilePublic && (
        <AppAlertBox severity='info' title='   Profile is private'>
          <Typography variant='body2'>{t('scoreboard.private')}</Typography>
        </AppAlertBox>
      )}

      <LanguageTabs
        contentMap={({ id }) => (
          <>
            <ScoreboardOverview languageId={id} />
            <ScorebaordLeaderboard languageId={id} start={0} end={100} />
          </>
        )}
      />
    </Stack>
  );
}
