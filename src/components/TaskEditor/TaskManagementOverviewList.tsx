import { ReactNode, useMemo } from 'react';
import {
  GET_TASKS,
  TasksData,
  TasksVars,
} from './TaskManagementOverview.graphql';
import { useQuery } from '@apollo/client';
import { GraphQLErrorHandler } from '../GraphQLErrorHandler';
import {
  Box,
  Chip,
  Divider,
  List,
  ListItemButton,
  Typography,
  Tooltip,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import MarkdownEditor from '../MarkdownEditor';
import BoxLoader from '../BoxLoader';
import { DifficultyTag } from '../Tasks';

interface TaskManagementOverviewListProps {
  languageId: string;
  searchTerm: string;
}

const TASK_GRID_COLUMNS = '0.4fr 3fr 1fr';

export function TaskManagementOverviewList({
  languageId,
  searchTerm,
}: TaskManagementOverviewListProps): ReactNode {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const { data, loading, error } = useQuery<TasksData, TasksVars>(GET_TASKS, {
    variables: { languageId },
  });

  const filteredTasks = useMemo(() => {
    if (!data?.tasks) return [];

    const q = searchTerm.toLowerCase().trim();

    return data.tasks
      .filter((task) => {
        if (!q) return true;

        return (
          task.name.toLowerCase().includes(q) ||
          task.description.toLowerCase().includes(q) ||
          task.tags.some((tag) => tag.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => Number(b.active) - Number(a.active));
  }, [data?.tasks, searchTerm]);

  if (loading) {
    return <BoxLoader />;
  }

  if (error) {
    return <GraphQLErrorHandler error={error} />;
  }

  if (!filteredTasks.length) {
    return (
      <Box sx={{ py: 4, textAlign: 'center' }}>
        <Typography color='text.secondary'>
          {t('tasks.noFilterTasks')}
        </Typography>
      </Box>
    );
  }

  return (
    <>
      {/* HEADER */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: TASK_GRID_COLUMNS,
          px: 2,
          py: 1,
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Typography variant='subtitle2' color='text.secondary'>
          {t('management.tasks.table.active')}
        </Typography>

        <Typography variant='subtitle2' color='text.secondary'>
          {t('management.tasks.table.name')}
        </Typography>

        <Typography
          variant='subtitle2'
          color='text.secondary'
          textAlign='right'
        >
          {t('management.tasks.table.difficulty')}
        </Typography>
      </Box>

      <List disablePadding>
        {filteredTasks.map((task, index) => (
          <div key={task.id}>
            <ListItemButton
              onClick={() => {
                void navigate(
                  `/p/tasks/-/${task.id}?languageId=${encodeURIComponent(languageId)}`,
                );
              }}
              sx={{
                display: 'grid',
                gridTemplateColumns: TASK_GRID_COLUMNS,
                px: 2,
                py: 1,
                alignItems: 'center',
                '&:hover': {
                  backgroundColor: 'action.hover',
                },
                '&:focus-visible': {
                  outline: '2px solid',
                  outlineColor: 'primary.main',
                },
                opacity: task.active ? 1 : 0.6,
              }}
            >
              {/* ACTIVE */}
              <Tooltip
                title={
                  task.active
                    ? t('management.tasks.table.active')
                    : t('management.tasks.table.inactive')
                }
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.75,
                  }}
                >
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      backgroundColor: task.active ? '#2e7d32' : '#bdbdbd',
                      flexShrink: 0,
                    }}
                  />
                  <Typography
                    variant='body2'
                    color={task.active ? 'text.primary' : 'text.disabled'}
                    sx={{ fontWeight: 500 }}
                  >
                    {task.active
                      ? t('management.tasks.table.active')
                      : t('management.tasks.table.inactive')}
                  </Typography>
                </Box>
              </Tooltip>

              {/* NAME + DESCRIPTION */}
              <Box>
                <Typography fontWeight={700}>{task.name}</Typography>

                <Box
                  sx={{
                    position: 'relative',
                    maxHeight: 80,
                    overflow: 'hidden',
                    borderRadius: 1,
                  }}
                >
                  <MarkdownEditor description={task.description} readonly />
                </Box>

                {/* TAGS */}
                <Box sx={{ mt: 0.5 }}>
                  {task.tags.map((tag) => (
                    <Chip
                      key={tag}
                      label={tag}
                      size='small'
                      sx={{ mr: 0.5, mb: 0.5 }}
                    />
                  ))}
                </Box>
              </Box>

              {/* DIFFICULTY */}
              <Box textAlign='right'>
                <DifficultyTag difficulty={task.difficulty} />
              </Box>
            </ListItemButton>

            {index < filteredTasks.length - 1 && <Divider />}
          </div>
        ))}
      </List>
    </>
  );
}
