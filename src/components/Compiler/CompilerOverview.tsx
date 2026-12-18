import React, { ReactNode, useEffect } from 'react';
import {
  Box,
  Typography,
  Link,
  Stack,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
  ButtonBase,
  Skeleton,
} from '@mui/material';

import { useQuery } from '@apollo/client';
import {
  ALL_COMPILERS_QUERY,
  AllCompilersQueryData,
  Compiler,
} from './CompilerOverview.graphql';
import BreadcrumbsNav from '../Navigation/BreadcrumbsNav';
import { useTranslation } from 'react-i18next';
import { InfoBox } from '../InfoBox';
import { useNavigate } from 'react-router-dom';
import LanguageAvatar from '../Code/LanguageAvatar';
import RelativeTime from '../RelativeTime';

const URL_COMPILER_ADD: string = import.meta.env
  .VITE_DOCS_COMPILER_ADD as string;
const URL_COMPILER_IMPLEMENT: string = import.meta.env
  .VITE_DOCS_COMPILER_IMPLEMENT as string;

export function CompilerOverview(): ReactNode {
  const { data, startPolling, stopPolling } = useQuery<AllCompilersQueryData>(
    ALL_COMPILERS_QUERY,
    {
      pollInterval: 10000,
    },
  );

  const { t } = useTranslation();

  useEffect(() => {
    startPolling(10000);
    return (): void => {
      stopPolling();
    };
  }, [startPolling, stopPolling]);

  return (
    <Stack spacing={3}>
      <BreadcrumbsNav
        items={[
          {
            label: t('dashboardPage.title', { keyPrefix: '' }),
            href: '/dashboard',
          },
          {
            label: t('admin.overview.title', { keyPrefix: '' }),
            href: '/p',
          },
          {
            label: t('admin.overview.compiler.title', { keyPrefix: '' }),
            href: '/compiler',
          },
        ]}
      />
      <Typography variant='h1' mb={1}>
        {t('admin.overview.compiler.title')}
      </Typography>

      <Box p={4}>
        <InfoBox>
          <Typography variant='body1' mb={1}>
            {t('admin.compiler.infobox.add')}
            <Link
              href={URL_COMPILER_ADD}
              target='_blank'
              rel='noopener noreferrer'
              underline='hover'
              color='primary'
            >
              {t('admin.compiler.infobox.add_link')}
            </Link>
          </Typography>
          <Typography variant='body1'>
            {t('admin.compiler.infobox.implement')}
            <Link
              href={URL_COMPILER_IMPLEMENT}
              target='_blank'
              rel='noopener noreferrer'
              underline='hover'
              color='primary'
            >
              {t('admin.compiler.infobox.implement_link')}
            </Link>
            .
          </Typography>
        </InfoBox>

        {!data && <CompilerListSkeleton />}
        {data && <CompilerList compilers={data.compilers} />}
      </Box>
    </Stack>
  );
}

interface CompilerListProps {
  compilers: Compiler[];
}

function CompilerList({ compilers }: CompilerListProps): ReactNode {
  const { i18n, t } = useTranslation();

  const navigate = useNavigate();
  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          px: 2,
          py: 1,
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Typography variant='subtitle2' color='text.secondary' sx={{ flex: 3 }}>
          {t('compiler.overview.compiler')}
        </Typography>
        <Typography
          variant='subtitle2'
          color='text.secondary'
          sx={{ flex: 1, textAlign: 'right' }}
        >
          {t('compiler.overview.uptime')}
        </Typography>
        <Typography
          variant='subtitle2'
          color='text.secondary'
          sx={{ flex: 1, textAlign: 'right' }}
        >
          {t('compiler.overview.last')}
        </Typography>
        <Typography
          variant='subtitle2'
          color='text.secondary'
          sx={{ flex: 1, textAlign: 'right' }}
        >
          {t('compiler.overview.cpu')}
        </Typography>
        <Typography
          variant='subtitle2'
          color='text.secondary'
          sx={{ flex: 1, textAlign: 'right' }}
        >
          {t('compiler.overview.memory')}
        </Typography>
      </Box>

      <List disablePadding>
        {compilers.map((item) => (
          <React.Fragment key={item.id}>
            <ButtonBase
              sx={{
                width: '100%',
                display: 'block',
                textAlign: 'inherit',
              }}
              focusRipple
              onClick={() => {
                void navigate(`/p/compilers/${item.id}`);
              }}
            >
              <ListItem
                button
                dense
                divider
                sx={{
                  py: 0.3,
                  display: 'flex',
                  alignItems: 'center',
                  px: 2,
                }}
              >
                <Box
                  sx={{
                    flex: 3,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <ListItemAvatar>
                    <LanguageAvatar languageName={item.language.languageName} />
                  </ListItemAvatar>

                  <ListItemText
                    primary={
                      <Typography variant='body2' fontWeight={500}>
                        {item.id}
                      </Typography>
                    }
                    secondary={
                      <Typography variant='caption' color='text.secondary'>
                        {item.language.languageName}
                      </Typography>
                    }
                  />
                </Box>

                <Typography
                  variant='body2'
                  fontWeight={600}
                  sx={{
                    flex: 1,
                    textAlign: 'right',
                  }}
                >
                  <RelativeTime
                    timestamp={item.createdAt}
                    locale={i18n.language}
                  />
                </Typography>

                <Typography
                  variant='body2'
                  fontWeight={600}
                  sx={{
                    flex: 1,
                    textAlign: 'right',
                  }}
                >
                  <RelativeTime
                    timestamp={item.lastReportedAt}
                    locale={i18n.language}
                  />
                </Typography>

                <Typography
                  variant='body2'
                  fontWeight={600}
                  sx={{
                    flex: 1,
                    textAlign: 'right',
                  }}
                >
                  {item.cpuCores}
                </Typography>

                <Typography
                  variant='body2'
                  fontWeight={600}
                  sx={{
                    flex: 1,
                    textAlign: 'right',
                  }}
                >
                  {item.memoryTotal}
                </Typography>
              </ListItem>
            </ButtonBase>
            <Divider />
          </React.Fragment>
        ))}
      </List>
    </Box>
  );
}

function CompilerListSkeleton(): ReactNode {
  const { t } = useTranslation();
  const placeholderItems = Array.from({ length: 5 });

  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          px: 2,
          py: 1,
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Typography variant='subtitle2' color='text.secondary' sx={{ flex: 3 }}>
          {t('compiler.overview.overview')}
        </Typography>
        <Typography
          variant='subtitle2'
          color='text.secondary'
          sx={{ flex: 1, textAlign: 'right' }}
        >
          {t('compiler.overview.uptime')}
        </Typography>
        <Typography
          variant='subtitle2'
          color='text.secondary'
          sx={{ flex: 1, textAlign: 'right' }}
        >
          {t('compiler.overview.last')}
        </Typography>
        <Typography
          variant='subtitle2'
          color='text.secondary'
          sx={{ flex: 1, textAlign: 'right' }}
        >
          {t('compiler.overview.cpu')}
        </Typography>
        <Typography
          variant='subtitle2'
          color='text.secondary'
          sx={{ flex: 1, textAlign: 'right' }}
        >
          {t('compiler.overview.memory')}
        </Typography>
      </Box>

      <List disablePadding>
        {placeholderItems.map((_, index) => (
          <React.Fragment key={index}>
            <ListItem
              dense
              divider
              sx={{
                py: 0.6,
                display: 'flex',
                alignItems: 'center',
                px: 2,
              }}
            >
              <Box sx={{ flex: 3, display: 'flex', alignItems: 'center' }}>
                <ListItemAvatar>
                  <Skeleton variant='circular' width={32} height={32} />
                </ListItemAvatar>

                <Box sx={{ ml: 2, flex: 1 }}>
                  <Skeleton variant='text' width='80%' height={18} />
                  <Skeleton variant='text' width='40%' height={14} />
                </Box>
              </Box>

              {Array.from({ length: 4 }).map((_, i) => (
                <Box key={i} sx={{ flex: 1, textAlign: 'right', px: 1 }}>
                  <Skeleton variant='text' width='60%' sx={{ ml: 'auto' }} />
                </Box>
              ))}
            </ListItem>
            <Divider />
          </React.Fragment>
        ))}
      </List>
    </Box>
  );
}
