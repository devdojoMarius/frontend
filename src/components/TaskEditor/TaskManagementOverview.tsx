import { ReactNode, useState } from 'react';
import BreadcrumbsNav from '../Navigation/BreadcrumbsNav';
import {
  Box,
  Button,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import LanguageTabs from '../Code/LanguageTabs';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../../types';
import { useUser } from '../../context/useUser';
import { TaskManagementOverviewList } from './TaskManagementOverviewList';

export function TaskManagementOverview(): ReactNode {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { hasRole } = useUser();

  const [searchTerm, setSearchTerm] = useState('');

  const breadcrumbsItems = [
    {
      label: t('dashboardPage.title', { keyPrefix: '' }),
      href: '/dashboard',
    },
    {
      label: t('management.tasks.title'),
      href: '/p',
    },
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
    <Stack spacing={3}>
      <BreadcrumbsNav items={breadcrumbsItems} />

      <Typography variant='h1'>{t('management.tasks.title')}</Typography>

      <LanguageTabs
        contentMap={({ id }) => (
          <>
            {/* Controls */}
            <Box
              sx={{
                px: 2,
                py: 1.5,
                display: 'flex',
                flexDirection: 'column',
                gap: 1,
              }}
            >
              {/* Row 1: Search + Create */}
              <Box
                sx={{
                  display: 'flex',
                  gap: 2,
                  alignItems: 'center',
                }}
              >
                <TextField
                  fullWidth
                  size='small'
                  placeholder={t('tasks.search')}
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                  }}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position='start'>
                          <SearchIcon fontSize='small' />
                        </InputAdornment>
                      ),
                    },
                  }}
                />

                <Button
                  variant='contained'
                  startIcon={<AddIcon />}
                  onClick={() => {
                    void navigate(
                      `/p/tasks/-?languageId=${encodeURIComponent(id)}`,
                    );
                  }}
                  sx={{ whiteSpace: 'nowrap' }}
                >
                  {t('label.create')}
                </Button>
              </Box>

              {/* Row 2: Reset */}
              <Box sx={{ display: 'flex' }}>
                <Box sx={{ flexGrow: 1 }} />
                <Button
                  size='small'
                  color='inherit'
                  onClick={() => {
                    setSearchTerm('');
                  }}
                >
                  {t('tasks.resetFilter')}
                </Button>
              </Box>
            </Box>

            {/* LIST */}
            <TaskManagementOverviewList
              languageId={id}
              searchTerm={searchTerm}
            />
          </>
        )}
      />
    </Stack>
  );
}
