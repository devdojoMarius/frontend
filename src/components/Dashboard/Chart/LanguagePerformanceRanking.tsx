import {
  Card,
  CardContent,
  Typography,
  Skeleton,
  useTheme,
} from '@mui/material';
import { BarChart } from '@mui/x-charts/BarChart';
import { LanguageProgress } from './types';
import React from 'react';
import { useTranslation } from 'react-i18next';

interface LanguagePerformanceRankingProps {
  data?: LanguageProgress[];
  loading?: boolean;
}

export default function LanguagePerformanceRanking({
  data,
  loading,
}: LanguagePerformanceRankingProps): React.ReactNode {
  const theme = useTheme();
  const { t } = useTranslation();

  if (loading) {
    return (
      <Card>
        <CardContent>
          <Skeleton width='50%' height={28} />
          <Skeleton variant='rectangular' height={300} />
        </CardContent>
      </Card>
    );
  }

  if (!data) return null;

  const sorted = [...data].sort((a, b) => b.averageScore - a.averageScore);

  return (
    <Card>
      <CardContent>
        <Typography variant='h6' gutterBottom>
          {t('dashboard.chart.performanceRanking')}
        </Typography>

        <BarChart
          height={350}
          layout='horizontal'
          series={[
            {
              data: sorted.map((l) => l.averageScore),
              label: 'Average Score',
              color: theme.palette.primary.main,
            },
          ]}
          yAxis={[
            {
              scaleType: 'band',
              data: sorted.map((l) => l.languageName),
            },
          ]}
          sx={{
            '.MuiBarElement-root': {
              rx: 8,
            },
          }}
        />
      </CardContent>
    </Card>
  );
}
