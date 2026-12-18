import { Box, Stack, Typography } from '@mui/material';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import BreadcrumbsNav from '../Navigation/BreadcrumbsNav';
import LanguageTabs from '../Code/LanguageTabs';
import '@mdxeditor/editor/style.css';
import TaskTab from './TaskTab';
import { PlatformDisconnected } from '../Platform/PlatformDisconnected';
import { useWebSocket } from '../../client/websocket/useWebSocket';

export default function TaskOverview(): ReactNode {
  const { t } = useTranslation();
  const { isConnected } = useWebSocket();

  return (
    <Stack spacing={3}>
      <BreadcrumbsNav
        items={[
          { label: t('dashboardPage.title'), href: '/dashboard' },
          { label: t('tasks.title'), href: '/tasks' },
        ]}
      />
      <Typography variant='h1' mb={1}>
        {t('tasks.title')}
      </Typography>
      <LanguageTabs
        contentMap={({ id }) => {
          return (
            <>
              {isConnected() && <TaskTab languageId={id} />}
              {!isConnected() && (
                <Box sx={{ pt: 2 }}>
                  <PlatformDisconnected />
                </Box>
              )}
            </>
          );
        }}
      />
    </Stack>
  );
}
