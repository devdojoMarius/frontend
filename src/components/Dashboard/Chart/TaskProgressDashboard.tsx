import { useQuery } from '@apollo/client';
import { Box, Stack } from '@mui/material';
import LanguageStatsCards from './LanguageStatsCards';
import LanguageStackedBarChart from './LanguageStackedBarChart';
import LanguagePerformanceRanking from './LanguagePerformanceRanking';
import { LanguageProgress } from './types';
import { useUser } from '../../../context/useUser';
import { GET_LANGUAGE_PROGRESS } from './TaskProgressDashboard.graphql';
import React from 'react';
import { GraphQLErrorHandler } from '../../GraphQLErrorHandler';

export default function TaskProgressDashboard(): React.ReactNode {
  const { user } = useUser();

  const { data, loading, error } = useQuery<{
    languageProgress: LanguageProgress[];
  }>(GET_LANGUAGE_PROGRESS, {
    variables: user?.id ? { input: { userId: user.id } } : undefined,
    skip: !user?.id,
  });

  if (error) {
    return <GraphQLErrorHandler error={error} />;
  }

  return (
    <Box
      sx={{
        width: '100%',
      }}
    >
      <Stack spacing={4}>
        {/* Stats Cards */}
        <LanguageStatsCards data={data?.languageProgress} loading={loading} />

        {/* Charts Section */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              md: '1fr 1fr',
            },
            gap: 4,
          }}
        >
          <LanguageStackedBarChart
            data={data?.languageProgress}
            loading={loading}
          />

          <LanguagePerformanceRanking
            data={data?.languageProgress}
            loading={loading}
          />
        </Box>
      </Stack>
    </Box>
  );
}
