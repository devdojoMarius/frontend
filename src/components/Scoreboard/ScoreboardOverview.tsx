import { useQuery } from '@apollo/client';
import { Box, Divider, Paper, Skeleton, Typography } from '@mui/material';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import {
  GET_USER_RANK,
  GetUserRankResponse,
} from './ScoreboardOverview.graphql';
import { useUser } from '../../context/useUser';
import {
  GRAPHQL_ERROR_CLASSIFICATION,
  hasGraphQlClassification,
} from '../../client/graphql';

interface ScoreboardOverviewProps {
  languageId: string;
}

export default function ScoreboardOverview({
  languageId,
}: ScoreboardOverviewProps): ReactNode {
  return (
    <>
      <Paper
        elevation={1}
        sx={{
          bgcolor: 'background.paper',
          borderRadius: 3,
          display: 'flex',
          flexDirection: 'column',
          padding: '8px 16px',
          margin: '8px 32px',
          gap: 2,
        }}
      >
        <ScoreboardHeader languageId={languageId} />
      </Paper>
    </>
  );
}

interface ScoreboardHeaderProps {
  languageId: string;
}

function ScoreboardHeader({ languageId }: ScoreboardHeaderProps): ReactNode {
  const { t } = useTranslation();
  const { user } = useUser();

  const { data, loading, error } = useQuery<GetUserRankResponse>(
    GET_USER_RANK,
    {
      variables: {
        input: {
          userId: user?.id,
          languageId,
        },
      },
      skip: !user,
    },
  );

  const notFound = hasGraphQlClassification(
    error,
    GRAPHQL_ERROR_CLASSIFICATION.NOT_FOUND,
  );

  return (
    <Box display='flex' alignItems='center' gap={2}>
      {/* Left: Title & description */}
      <Box flex={1}>
        <Typography variant='h6' fontWeight={600}>
          {t('scoreboard.title')}
        </Typography>

        <Typography variant='body2' color='text.secondary'>
          {!notFound && t('scoreboard.subtitle')}
          {notFound && t('scoreboard.subtitleNoRank')}
        </Typography>
      </Box>

      {/* Right: Rank / Points box */}
      <Box
        display='flex'
        alignItems='center'
        sx={{
          p: 2,
          borderRadius: 2,
          flexShrink: 0,
        }}
      >
        {/* Rank */}
        {loading && <Skeleton variant='text' width={200} height={18} />}
        {!loading && !notFound && (
          <>
            <Typography variant='body2' color='text.secondary'>
              {t('scoreboard.rank.label')}:{' '}
              <strong>#{data?.userRank.rank}</strong>
            </Typography>

            <Divider orientation='vertical' flexItem sx={{ mx: 2 }} />

            {/* Points placeholder */}
            <Typography variant='body2' color='text.secondary'>
              {t('scoreboard.points.label')}:{' '}
              <strong>{data?.userRank.totalScore}</strong>
            </Typography>
          </>
        )}
      </Box>
    </Box>
  );
}
