import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  Box,
  Stack,
  Divider,
  Rating,
} from '@mui/material';
import { ReactNode, useEffect, useState } from 'react';
import {
  GET_NEXT_TASK,
  NextTaskData,
  SET_TASK_RATING,
  SetTaskRatingData,
  SetTaskRatingVars,
} from './TaskCompleteDialog.graphql';
import { useUser } from '../../context/useUser';
import { useMutation, useQuery } from '@apollo/client';
import { TaskProgressState } from '../../types';
import DifficultyTag from './DifficultyTag';
import { GraphQLErrorHandler } from '../GraphQLErrorHandler';
import { useTranslation } from 'react-i18next';

export interface TaskCompleteDialogProps {
  open: boolean;
  languageId?: string;
  taskId: string;
  score: number;
  onClose: () => void;
  onNext?: (taskId?: string) => void;
}

export function TaskCompleteDialog({
  open,
  languageId,
  taskId,
  score,
  onClose,
  onNext,
}: TaskCompleteDialogProps): ReactNode {
  const { t } = useTranslation(undefined, { keyPrefix: 'code.completeDialog' });

  const [rating, setRating] = useState<number | null>(null);

  const { user } = useUser();
  const { data, loading, error } = useQuery<NextTaskData>(GET_NEXT_TASK, {
    skip: !open || !user?.id || !languageId,
    variables: {
      input: {
        userId: user?.id,
        languageId,
        state: TaskProgressState.NOT_STARTED,
      },
    },
    fetchPolicy: 'network-only',
  });

  const [setTaskRatingMutation, { loading: savingRating }] = useMutation<
    SetTaskRatingData,
    SetTaskRatingVars
  >(SET_TASK_RATING);

  useEffect(() => {
    if (open) {
      setRating(null);
    }
  }, [open]);

  const handleNext = async (): Promise<void> => {
    if (rating && user?.id) {
      await setTaskRatingMutation({
        variables: {
          input: {
            taskId,
            userId: user.id,
            rating,
          },
        },
      });
    }

    onNext?.(data?.nextTask.id);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth='xs' fullWidth>
      <DialogTitle>{t('title')}</DialogTitle>

      <DialogContent dividers>
        <Box sx={{ py: 1 }}>
          {error && (
            <GraphQLErrorHandler
              error={error}
              onNotFound={
                <Typography variant='body2' color='text.secondary'>
                  {t('noTasks')}
                </Typography>
              }
            />
          )}

          {!error && data && (
            <Stack spacing={2}>
              {/* Score */}
              <Typography variant='body1'>{t('score', { score })}</Typography>

              {/* Rating */}
              <Box>
                <Typography variant='subtitle2' gutterBottom>
                  {t('rateTask')}
                </Typography>

                <Stack direction='row' spacing={1.5} alignItems='center'>
                  <Rating
                    value={rating}
                    onChange={(_, value) => {
                      setRating(value);
                    }}
                    precision={1}
                    size='large'
                  />

                  <Typography variant='body2' color='text.secondary'>
                    {rating ? t('ratingValue', { rating }) : t('ratingEmpty')}
                  </Typography>
                </Stack>
              </Box>

              <Divider />

              {/* Next Task */}
              <Typography variant='overline' color='text.secondary'>
                {t('nextTask')}
              </Typography>

              <Typography variant='h6' color='primary'>
                {data.nextTask.name}
              </Typography>

              <DifficultyTag difficulty={data.nextTask.difficulty} />
            </Stack>
          )}
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} variant='outlined' color='secondary'>
          {t('close')}
        </Button>
        {}
        {onNext && data?.nextTask && (
          <Button
            disabled={loading || savingRating}
            onClick={() => {
              void handleNext();
            }}
            variant='contained'
            color='primary'
          >
            {t('next')}
          </Button>
        )}

        {onNext && !data?.nextTask && (
          <Button
            onClick={() => {
              onNext(data?.nextTask.id);
            }}
            variant='contained'
            color='primary'
          >
            {t('taskPage')}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
