import {
  Card,
  CardContent,
  Typography,
  Grid,
  Skeleton,
  Box,
} from '@mui/material';
import { LanguageProgress } from './types';
import React from 'react';
import { useTranslation } from 'react-i18next';

interface LanguageStatsCardsProps {
  data?: LanguageProgress[];
  loading?: boolean;
}

export default function LanguageStatsCards({
  data,
  loading,
}: LanguageStatsCardsProps): React.ReactNode {
  const { t } = useTranslation();
  const renderSkeleton = (): React.ReactNode => (
    <Grid container spacing={3}>
      {[1, 2, 3].map((i) => (
        <Grid item xs={12} sm={6} md={4} key={i}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Skeleton width='60%' height={24} />
              <Skeleton width='40%' height={40} />
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );

  if (loading) {
    return <Box width='100%'>{renderSkeleton()}</Box>;
  }

  if (!data) {
    return null;
  }

  const totalScore = data.reduce((a, b) => a + b.totalScore, 0);
  const totalTasks = data.reduce((a, b) => a + b.totalTasks, 0);
  const completed = data.reduce((a, b) => a + b.completedTasks, 0);

  const completionRate =
    totalTasks > 0 ? Math.round((completed / totalTasks) * 100) : 0;

  const bestLanguage = [...data].sort(
    (a, b) => b.averageScore - a.averageScore,
  )[0];

  return (
    <Box width='100%'>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={4}>
          <Card
            sx={{
              height: '100%',
              borderRadius: 3,
              boxShadow: 2,
            }}
          >
            <CardContent>
              <Typography variant='subtitle2' color='text.secondary'>
                {t('dashboard.chart.totalScore')}
              </Typography>
              <Typography variant='h4' fontWeight={600}>
                {totalScore}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <Card
            sx={{
              height: '100%',
              borderRadius: 3,
              boxShadow: 2,
            }}
          >
            <CardContent>
              <Typography variant='subtitle2' color='text.secondary'>
                {t('dashboard.chart.completion')}
              </Typography>
              <Typography variant='h4' fontWeight={600}>
                {completionRate}%
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {bestLanguage.languageName && (
          <Grid item xs={12} sm={6} md={4}>
            <Card
              sx={{
                height: '100%',
                borderRadius: 3,
                boxShadow: 2,
              }}
            >
              <CardContent>
                <Typography variant='subtitle2' color='text.secondary'>
                  {t('dashboard.chart.bestLanguage')}
                </Typography>
                <Typography variant='h5' fontWeight={600}>
                  {bestLanguage.languageName}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        )}
      </Grid>
    </Box>
  );
}
