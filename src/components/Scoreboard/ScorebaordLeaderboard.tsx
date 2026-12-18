import {
  Typography,
  Box,
  List,
  ListItem,
  Skeleton,
  Divider,
  ListItemButton,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import React, { ReactNode } from 'react';
import { useQuery } from '@apollo/client';
import {
  LEADERBOARD_QUERY,
  LeaderboardQueryArgs,
  LeaderboardQueryData,
} from './ScorebaordLeaderboard.graphql';

const LEADERBOARD_GRID_COLUMNS = '1fr 4fr 2fr';

interface ScorebaordLeaderboardProps {
  languageId: string;
  start: number;
  end: number;
}

export default function ScorebaordLeaderboard({
  languageId,
  start,
  end,
}: ScorebaordLeaderboardProps): ReactNode {
  const { t } = useTranslation();

  const { data, loading, error } = useQuery<
    LeaderboardQueryData,
    LeaderboardQueryArgs
  >(LEADERBOARD_QUERY, {
    variables: { input: { languageId, start, end } },
  });

  if (error) {
    return <Typography color='error'>{t('scoreboard.error')}</Typography>;
  }

  return (
    <>
      {/* Column header */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: LEADERBOARD_GRID_COLUMNS,
          px: 2,
          py: 1,
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Typography variant='subtitle2' color='text.secondary'>
          {t('scoreboard.position')}
        </Typography>
        <Typography variant='subtitle2' color='text.secondary'>
          {t('scoreboard.player')}
        </Typography>
        <Typography
          variant='subtitle2'
          color='text.secondary'
          textAlign='right'
        >
          {t('scoreboard.points.label')}
        </Typography>
      </Box>

      {/* List */}
      {(loading || !data) && <ScorebaordLeaderboardSkeleton />}

      {!loading && data && (
        <List disablePadding>
          {data.leaderboard.length > 0 ? (
            data.leaderboard.map((row) => (
              <React.Fragment key={row.user.name}>
                <ListItem disablePadding divider>
                  <ListItemButton
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: LEADERBOARD_GRID_COLUMNS,
                      px: 2,
                      py: 0.75,
                      alignItems: 'center',
                      '&:hover': {
                        backgroundColor: 'action.hover',
                      },
                    }}
                  >
                    {/* Rank */}
                    <Typography fontWeight={600}>#{row.rank}</Typography>

                    {/* Player */}
                    <Typography>{row.user.name}</Typography>

                    {/* Points */}
                    <Typography textAlign='right' fontWeight={600}>
                      {row.totalScore}
                    </Typography>
                  </ListItemButton>
                </ListItem>
              </React.Fragment>
            ))
          ) : (
            <Box sx={{ py: 4, textAlign: 'center' }}>
              <Typography color='text.secondary'>
                {t('scoreboard.noPlayersFound')}
              </Typography>
            </Box>
          )}
        </List>
      )}
    </>
  );
}

function ScorebaordLeaderboardSkeleton({
  rows = 6,
}: {
  rows?: number;
}): ReactNode {
  return (
    <List disablePadding>
      {Array.from({ length: rows }).map((_, index) => (
        <React.Fragment key={index}>
          <ListItem
            dense
            sx={{
              display: 'grid',
              gridTemplateColumns: LEADERBOARD_GRID_COLUMNS,
              px: 2,
              py: 0.75,
              alignItems: 'center',
            }}
          >
            <Skeleton width={40} height={18} />
            <Skeleton width='60%' height={18} />
            <Skeleton width={50} height={18} sx={{ ml: 'auto' }} />
          </ListItem>

          <Divider />
        </React.Fragment>
      ))}
    </List>
  );
}
