// UserManagementOverview.tsx
import { ReactNode, useState } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import BreadcrumbsNav from '../Navigation/BreadcrumbsNav.tsx';
import SearchField from '../SearchField.tsx';
import { useTranslation } from 'react-i18next';
import { useUser } from '../../context/useUser.ts';
import { UserRole } from '../../types/index.ts';
import { UserOverviewList } from './UserOverviewList.tsx';

export function UserManagementOverview(): ReactNode {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const { hasRole } = useUser();

  const breadcrumbsItems = [
    { label: t('dashboardPage.title', { keyPrefix: '' }), href: '/dashboard' },
    { label: t('management.users.title'), href: '/management' },
  ];

  if (hasRole([UserRole.ADMIN])) {
    breadcrumbsItems.splice(1, 0, {
      label: t('admin.overview.title', { keyPrefix: '' }),
      href: '/p',
    });
  } else if (hasRole([UserRole.PROFESSOR])) {
    breadcrumbsItems.splice(1, 0, {
      label: t('professor.overview.title', { keyPrefix: '' }),
      href: '/p',
    });
  }

  return (
    <Stack spacing={3} sx={{ height: '100%', width: '100%' }}>
      <BreadcrumbsNav items={breadcrumbsItems} />
      <Typography variant='h1'>{t('management.users.title')}</Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
        <Box
          sx={{
            display: 'flex',
            gap: 2,
            justifyContent: 'space-between',
            pb: 2,
            alignItems: 'center',
          }}
        >
          <SearchField
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder={t('tasks.search')}
            sx={{ width: '100%' }}
          />
        </Box>

        <UserOverviewList searchTerm={searchTerm} />
      </Box>
    </Stack>
  );
}
