import React, { ReactNode } from 'react';
import { LineChart } from '@mui/x-charts';
import {
  COMPILER_QUERY,
  CompilerQueryData,
  CompilerQueryVariables,
  CompilerWithAnalytics,
} from './CompilerOverview.graphql';
import { useQuery } from '@apollo/client';
import {
  Box,
  Divider,
  Paper,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material';
import BreadcrumbsNav from '../Navigation/BreadcrumbsNav';
import { useTranslation } from 'react-i18next';
import LanguageAvatar from '../Code/LanguageAvatar';

interface CompilerDetailOverviewProps {
  compilerId?: string;
}

export default function CompilerDetailOverview({
  compilerId,
}: CompilerDetailOverviewProps): React.ReactNode {
  const { t } = useTranslation();
  const { data, loading } = useQuery<CompilerQueryData, CompilerQueryVariables>(
    COMPILER_QUERY,
    {
      variables: { input: { id: compilerId ?? '' } },
      pollInterval: 10000,
    },
  );

  return (
    <>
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
            href: '/p/compilers',
          },
          {
            label: compilerId ?? '',
            href: '/compiler',
          },
        ]}
      />
      <Paper
        elevation={1}
        sx={{
          bgcolor: 'background.paper',
          p: 2,
          borderRadius: 3,
          display: 'flex',
          flexDirection: 'column',
          padding: '8px 16px',
          margin: '32px',
          gap: 2,
        }}
      >
        {!loading && data ? (
          <CompilerHeader compiler={data.compiler} totalTasks={42} />
        ) : (
          <CompilerHeaderSkeleton />
        )}
      </Paper>
      {!loading && data ? (
        <CompilerAnalyticsChart analytics={data.compiler.analytics} />
      ) : (
        <CompilerAnalyticsChartSkeleton />
      )}
    </>
  );
}

interface CompilerResourceAnalytic {
  timestamp: number;
  averageCpu: number;
  averageMemory: number;
}

interface Props {
  analytics: CompilerResourceAnalytic[];
}

function CompilerAnalyticsChart({ analytics }: Props): React.ReactNode {
  const { t } = useTranslation();

  const sorted = React.useMemo(
    () => [...analytics].sort((a, b) => a.timestamp - b.timestamp),
    [analytics],
  );

  const xData = sorted.map((a) =>
    new Date(a.timestamp).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    }),
  );

  const cpuData: number[] = sorted.map((a) =>
    Number.parseFloat(a.averageCpu.toFixed(2)),
  );

  const memoryData: number[] = sorted.map((a) =>
    Number.parseFloat(a.averageMemory.toFixed(2)),
  );

  return (
    <Stack spacing={4} sx={{ width: '100%' }}>
      <Box>
        <Typography variant='h6' gutterBottom>
          {t('compiler.detail.chart.cpu')}
        </Typography>
        <LineChart
          height={300}
          xAxis={[{ data: xData, scaleType: 'point' }]}
          yAxis={[{ min: 0, max: 100 }]}
          series={[
            {
              id: 'cpu',
              label: 'Average CPU',
              data: cpuData,
              area: true,
              color: 'rgba(41, 67, 194, 1)',
              showMark: false,
            },
          ]}
          grid={{ horizontal: true }}
        />
      </Box>

      <Box>
        <Typography variant='h6' gutterBottom>
          {t('compiler.detail.chart.memory')}
        </Typography>
        <LineChart
          height={300}
          xAxis={[{ data: xData, scaleType: 'point' }]}
          yAxis={[{ min: 0, max: 100 }]}
          series={[
            {
              id: 'memory',
              label: 'Average Memory',
              data: memoryData,
              area: true,
              color: 'rgba(41, 67, 194, 1)',
              showMark: false,
            },
          ]}
          grid={{ horizontal: true }}
        />
      </Box>
    </Stack>
  );
}

function CompilerAnalyticsChartSkeleton(): React.ReactNode {
  const { t } = useTranslation();

  return (
    <Stack spacing={4} sx={{ width: '100%' }}>
      <Box>
        <Typography variant='h6' gutterBottom>
          {t('compiler.detail.chart.cpu')}
        </Typography>
        <Skeleton
          variant='rectangular'
          animation='wave'
          height={300}
          sx={{
            borderRadius: 2,
            bgcolor: 'action.hover',
          }}
        />
      </Box>

      <Box>
        <Typography variant='h6' gutterBottom>
          {t('compiler.detail.chart.memory')}
        </Typography>
        <Skeleton
          variant='rectangular'
          animation='wave'
          height={300}
          sx={{
            borderRadius: 2,
            bgcolor: 'action.hover',
          }}
        />
      </Box>
    </Stack>
  );
}

interface CompilerHeaderProps {
  compiler: CompilerWithAnalytics;
  totalTasks?: number;
}

function CompilerHeader({
  compiler,
  totalTasks = 0,
}: CompilerHeaderProps): ReactNode {
  const { t } = useTranslation();
  return (
    <Box display='flex' alignItems='center' gap={2}>
      <LanguageAvatar languageName={compiler.language.languageName} />

      {/* Compiler Info */}
      <Box flex={1}>
        <Typography variant='h6' fontWeight={600}>
          {compiler.id}
        </Typography>

        <Typography variant='body2' color='text.secondary'>
          {compiler.language.languageName}
        </Typography>
      </Box>

      {/* Ressourceninfo */}
      <Box
        display='flex'
        alignItems='center'
        sx={{
          p: 2,
          borderRadius: 2,
        }}
      >
        <Typography variant='body2' color='text.secondary'>
          {t('compiler.detail.cores', { count: compiler.cpuCores })}
        </Typography>

        <Divider orientation='vertical' flexItem sx={{ mx: 2 }} />

        <Typography variant='body2' color='text.secondary'>
          {t('compiler.detail.memory', { count: compiler.memoryTotal })}
        </Typography>

        <Divider orientation='vertical' flexItem sx={{ mx: 2 }} />

        <Typography variant='body2' color='text.secondary'>
          {t('compiler.detail.tasks', { count: totalTasks })}
        </Typography>
      </Box>
    </Box>
  );
}

function CompilerHeaderSkeleton(): ReactNode {
  return (
    <Box display='flex' alignItems='center' gap={2}>
      {/* Avatar Skeleton */}
      <Skeleton variant='circular' width={40} height={40} />

      {/* Compiler Info */}
      <Box flex={1}>
        <Skeleton variant='text' width='50%' height={24} />
        <Skeleton variant='text' width='30%' height={18} />
      </Box>

      {/* Rechte Info-Box (CPU / Memory / Tasks) */}
      <Box
        display='flex'
        alignItems='center'
        sx={{
          p: 2,
          borderRadius: 2,
          flexShrink: 0,
        }}
      >
        <Skeleton variant='text' width={80} height={18} />
        <Divider orientation='vertical' flexItem sx={{ mx: 2 }} />

        <Skeleton variant='text' width={80} height={18} />
        <Divider orientation='vertical' flexItem sx={{ mx: 2 }} />

        <Skeleton variant='text' width={60} height={18} />
      </Box>
    </Box>
  );
}
