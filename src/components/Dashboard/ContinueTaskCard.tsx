import { ReactNode } from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Divider,
  Typography,
  Button,
  Box,
  Skeleton,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@apollo/client';
import { useNavigate } from 'react-router-dom';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import AddIcon from '@mui/icons-material/Add';
import { useUser } from '../../context/useUser';
import { GET_NEXT_TASK, NextTaskData } from './ContinueTaskCard.graphql';
import { GraphQLErrorHandler } from '../GraphQLErrorHandler';

export default function ContinueTaskCard(): ReactNode {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user } = useUser();

  const { data, loading, error } = useQuery<NextTaskData>(GET_NEXT_TASK, {
    skip: !user?.id,
    variables: {
      input: {
        userId: user?.id,
        state: 'RUNNING',
      },
    },
  });

  const nextTask = data?.nextTask;

  const handleContinueTask = (): void => {
    if (nextTask?.id) {
      void navigate(`/tasks/${nextTask.id}`);
    }
  };

  const handleStartNewTask = (): void => {
    void navigate('/tasks');
  };

  const cardSx = {
    width: '100%',
    boxShadow: 3,
    borderRadius: 3,
    px: { xs: 2, sm: 3 },
    py: 2,
    transition: 'box-shadow 0.2s ease',
    '&:hover': { boxShadow: 6 },
  };

  if (loading || !user?.id) {
    return (
      <>
        <Divider />
        <Card sx={cardSx}>
          <CardContent>
            <Skeleton width='40%' height={32} sx={{ mb: 2 }} />
            <Skeleton width='60%' height={28} sx={{ mb: 1 }} />
            <Skeleton width='100%' height={20} />
            <Skeleton width='90%' height={20} />
          </CardContent>

          <CardActions
            sx={{
              flexDirection: { xs: 'column', sm: 'row' },
              gap: 2,
              px: 2,
              pb: 2,
            }}
          >
            <Skeleton variant='rounded' width='100%' height={36} />
            <Skeleton variant='rounded' width='100%' height={36} />
          </CardActions>
        </Card>
        <Divider />
      </>
    );
  }

  if (error) {
    return <GraphQLErrorHandler error={error} onNotFound={undefined} />;
  }

  if (!nextTask) {
    return (
      <>
        <Divider />
        <Card sx={cardSx}>
          <CardContent>
            <Typography variant='h5' gutterBottom color='primary'>
              {t('dashboard.continueTaskCard.noTaskTitle')}
            </Typography>
            <Typography variant='body2' color='text.secondary' sx={{ mb: 2 }}>
              {t('dashboard.continueTaskCard.noTaskDescription')}
            </Typography>
          </CardContent>

          <CardActions
            sx={{
              flexDirection: { xs: 'column', sm: 'row' },
              gap: 2,
              px: 2,
              pb: 2,
            }}
          >
            <Button
              fullWidth
              variant='contained'
              startIcon={<AddIcon />}
              onClick={handleStartNewTask}
            >
              {t('dashboard.continueTaskCard.startFirstTask')}
            </Button>
          </CardActions>
        </Card>
        <Divider />
      </>
    );
  }

  return (
    <>
      <Divider />
      <Card sx={cardSx}>
        <CardContent>
          <Typography variant='h5' gutterBottom color='primary'>
            {t('dashboard.continueTaskCard.title')}
          </Typography>

          <Box sx={{ mb: 2 }}>
            <Typography variant='h6' gutterBottom>
              {nextTask.name}
            </Typography>

            {nextTask.description && (
              <Typography variant='body2' color='text.secondary'>
                {nextTask.description}
              </Typography>
            )}
          </Box>
        </CardContent>

        <CardActions
          sx={{
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            gap: 2,
            px: 2,
            pb: 2,
          }}
        >
          <Button
            fullWidth
            variant='contained'
            startIcon={<PlayArrowIcon />}
            onClick={handleContinueTask}
          >
            {t('dashboard.continueTaskCard.continueButton')}
          </Button>

          <Button
            fullWidth
            variant='outlined'
            startIcon={<AddIcon />}
            onClick={handleStartNewTask}
          >
            {t('dashboard.continueTaskCard.newTaskButton')}
          </Button>
        </CardActions>
      </Card>
      <Divider />
    </>
  );
}
