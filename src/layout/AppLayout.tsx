import * as React from 'react';
import { DashboardLayout, NavigationItem } from '@toolpad/core';
import { ReactRouterAppProvider } from '@toolpad/core/react-router';
import { Outlet } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';
import DashboardIcon from '@mui/icons-material/Dashboard';
import SchoolIcon from '@mui/icons-material/School';
import FormatListNumberedIcon from '@mui/icons-material/FormatListNumbered';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import SettingsIcon from '@mui/icons-material/Settings';
import { useUser } from '../context/useUser';
import { UserRole } from '../types/clientTypes';
import { Box, Container, Stack } from '@mui/material';
import { LocaleSwitcher } from '../locale';
import QuickOptions from './QuickOptions';
import { useTranslation } from 'react-i18next';
import PageTransition from '../theme/PageTransition';
import { TypewriterText } from '../components';
import SidebarFooterAccount from './SidebarFooterAccount';

export default function AppLayout(): React.ReactNode {
  const { t } = useTranslation();
  const theme = useTheme();
  const { user } = useUser();

  const NAVIGATION: NavigationItem[] = React.useMemo(() => {
    const items: NavigationItem[] = [
      {
        kind: 'header',
        title: t('navigation.main'),
      },
      {
        kind: 'page',
        segment: 'dashboard',
        title: t('navigation.dashboard'),
        icon: <DashboardIcon />,
      },
      {
        kind: 'page',
        segment: 'tasks',
        title: t('navigation.tasks'),
        icon: <SchoolIcon />,
      },
      {
        kind: 'divider',
      },
      {
        kind: 'header',
        title: t('navigation.stats'),
      },
      {
        kind: 'page',
        segment: 'scoreboard',
        title: t('navigation.scoreboard'),
        icon: <FormatListNumberedIcon />,
      },
      {
        kind: 'divider',
      },
      {
        kind: 'header',
        title: t('navigation.management'),
      },
      {
        kind: 'page',
        segment: 'settings',
        title: t('navigation.settings'),
        icon: <SettingsIcon />,
      },
    ];

    if (user?.role === UserRole.PROFESSOR) {
      items.push({
        kind: 'page',
        segment: 'p',
        title: t('navigation.professor'),
        icon: <AdminPanelSettingsIcon />,
      });
    }

    if (user?.role === UserRole.ADMIN) {
      items.push({
        kind: 'page',
        segment: 'p',
        title: t('navigation.admin'),
        icon: <AdminPanelSettingsIcon />,
      });
    }

    return items;
  }, [user, t]);

  return (
    <ReactRouterAppProvider
      navigation={NAVIGATION}
      branding={{
        title: t('appName'),
        logo: (
          <TypewriterText
            sx={(theme) => ({
              fontWeight: '900',
              letterSpacing: '0.2em',
              color: theme.palette.primary.light,

              display: {
                xs: 'none',
                md: 'block',
              },
            })}
            pause={5000}
          >
            {t('appSlogan')}
          </TypewriterText>
        ),
      }}
      theme={theme}
    >
      <DashboardLayout
        slots={{
          toolbarActions: ToolbarActions,
          sidebarFooter: SidebarFooterAccount,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            width: '100%',
          }}
        >
          <Box sx={{ width: '100%', maxWidth: 1333 }}>
            <Container maxWidth='lg' sx={{ py: 4 }}>
              <PageTransition>
                <Outlet />
              </PageTransition>
            </Container>
          </Box>
        </Box>
      </DashboardLayout>
    </ReactRouterAppProvider>
  );
}

function ToolbarActions(): React.ReactNode {
  return (
    <Stack direction='row' alignItems='center' gap='16px'>
      <QuickOptions />
      <LocaleSwitcher />
    </Stack>
  );
}
