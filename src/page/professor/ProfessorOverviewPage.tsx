import { ReactNode } from 'react';
import { Typography, Stack } from '@mui/material';
import Code from '@mui/icons-material/Code';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import BreadcrumbsNav from '../../components/Navigation/BreadcrumbsNav';
import CardsOverview from '../../components/CardsOverview';

export default function ProfessorOverviewPage(): ReactNode {
  const navigate = useNavigate();
  const { t } = useTranslation(undefined, { keyPrefix: 'professor.overview' });
  const { t: tGlobal } = useTranslation();

  const titles = [
    {
      title: tGlobal('management.overview.tasks.title'),
      description: tGlobal('management.overview.tasks.description'),
      icon: <Code fontSize='large' />,
      path: '/p/tasks',
      external: false,
    },
  ];

  return (
    <Stack spacing={3}>
      <BreadcrumbsNav
        items={[
          { label: tGlobal('dashboardPage.title'), href: '/dashboard' },
          { label: t('title') },
        ]}
      />
      <Typography variant='h1'>{t('title')}</Typography>
      <CardsOverview titles={titles} navigate={navigate} />
    </Stack>
  );
}
