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

interface LanguageStackedBarChartProps {
  data?: LanguageProgress[];
  loading?: boolean;
}

export default function LanguageStackedBarChart({
  data,
  loading,
}: LanguageStackedBarChartProps): React.ReactNode {
  const theme = useTheme();
  const { t } = useTranslation();

  if (loading) {
    return (
      <Card>
        <CardContent>
          <Skeleton width='40%' height={28} />
          <Skeleton variant='rectangular' height={300} />
        </CardContent>
      </Card>
    );
  }

  if (!data || data.length === 0) return null;

  const languages = data.map((l) => l.languageName);
  const completed = data.map((l) => l.completedTasks);
  const remaining = data.map((l) => l.totalTasks - l.completedTasks);

  const completedColor = theme.palette.primary.main;
  const remainingColor = theme.palette.action.disabledBackground;

  return (
    <Card elevation={3}>
      <CardContent>
        <Typography variant='h6' gutterBottom>
          {t('dashboard.chart.completionByLanguage')}
        </Typography>

        <BarChart
          height={350}
          layout='horizontal'
          series={[
            {
              data: completed,
              stack: 'tasks',
              label: 'Completed',
              color: completedColor,
            },
            {
              data: remaining,
              stack: 'tasks',
              label: 'Remaining',
              color: remainingColor,
            },
          ]}
          yAxis={[
            {
              scaleType: 'band',
              data: languages,
            },
          ]}
          sx={{
            '.MuiBarElement-root': {
              rx: 8,
            },
            '.MuiBarElement-root:hover': {
              filter: 'brightness(1.1)',
            },
          }}
        />
      </CardContent>
    </Card>
  );
}
