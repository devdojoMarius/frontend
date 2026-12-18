import { ReactNode } from 'react';
import { Typography, Stack } from '@mui/material';
import Code from '@mui/icons-material/Code';
import DnsIcon from '@mui/icons-material/Dns';
import Commit from '@mui/icons-material/MergeType';
import PersonIcon from '@mui/icons-material/Person';
import DescriptionIcon from '@mui/icons-material/Description';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import BreadcrumbsNav from '../Navigation/BreadcrumbsNav.tsx';
import CardsOverview from '../CardsOverview.tsx';

export default function AdminOverview(): ReactNode {
  const navigate = useNavigate();
  const { t } = useTranslation(undefined, { keyPrefix: 'admin.overview' });
  const { t: tGlobal } = useTranslation();

  const titles = [
    {
      title: t('programmingLanguage.title'),
      description: t('programmingLanguage.description'),
      icon: <Code fontSize='large' />,
      path: '/p/languages',
      external: false,
    },
    {
      title: tGlobal('management.overview.tasks.title'),
      description: tGlobal('management.overview.tasks.description'),
      icon: <Code fontSize='large' />,
      path: '/p/tasks',
      external: false,
    },
    {
      title: t('userManagement.title'),
      description: t('userManagement.description'),
      icon: <PersonIcon fontSize='large' />,
      path: '/p/users',
      external: false,
    },
    {
      title: t('compiler.title'),
      description: t('compiler.description'),
      icon: <DnsIcon fontSize='large' />,
      path: '/p/compilers',
      external: false,
    },
    {
      title: t('gitlab.title'),
      description: t('gitlab.description'),
      icon: <Commit fontSize='large' />,
      path: 'https://gitlab.mi.hdm-stuttgart.de/DevDojo',
      external: true,
    },
    {
      title: t('docs.title'),
      description: t('docs.description'),
      icon: <DescriptionIcon fontSize='large' />,
      path: 'https://documentation-2fd8d1.pages.mi.hdm-stuttgart.de/',
      external: true,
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
