import {
  Box,
  ButtonBase,
  Chip,
  Divider,
  List,
  ListItemButton,
  Rating,
  Typography,
} from '@mui/material';
import React, { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Task } from './TaskOverview.graphql';
import { DifficultyTag, ProgressStateTag } from '../Tasks';
import '@mdxeditor/editor/style.css';
import MarkdownEditor from '../MarkdownEditor';

const TASK_GRID_COLUMNS_DESKTOP = '3fr 1fr 1fr 1fr';
const TASK_GRID_COLUMNS_MOBILE = '1fr';

interface TaskListProps {
  tasks: Task[];
}

export default function TaskList({ tasks }: TaskListProps): ReactNode {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <>
      <Box
        sx={{
          display: { xs: 'none', md: 'grid' },
          gridTemplateColumns: TASK_GRID_COLUMNS_DESKTOP,
          px: 2,
          py: 1,
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Typography variant='subtitle2' color='text.secondary'>
          {t('tasks.task')}
        </Typography>

        <Typography
          variant='subtitle2'
          color='text.secondary'
          textAlign='right'
        >
          {t('tasks.difficulty')}
        </Typography>

        {/* Rating */}
        <Typography
          variant='subtitle2'
          color='text.secondary'
          textAlign='right'
        >
          {t('tasks.rating')}
        </Typography>

        <Typography
          variant='subtitle2'
          color='text.secondary'
          textAlign='right'
        >
          {t('tasks.status')}
        </Typography>
      </Box>

      <List disablePadding>
        {tasks.map((task) => {
          return (
            <React.Fragment key={task.id}>
              <ButtonBase
                sx={{
                  width: '100%',
                  display: 'block',
                  textAlign: 'inherit',
                }}
                focusRipple
                onClick={() => {
                  void navigate(`/tasks/${task.id}`);
                }}
              >
                <ListItemButton
                  dense
                  divider
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                      xs: TASK_GRID_COLUMNS_MOBILE,
                      md: TASK_GRID_COLUMNS_DESKTOP,
                    },
                    gap: { xs: 1, md: 0 },
                    px: 2,
                    py: 1.5,
                    alignItems: { xs: 'flex-start', md: 'center' },
                    '&:hover': {
                      backgroundColor: 'action.hover',
                    },
                    '&:focus-visible': {
                      outline: '2px solid',
                      outlineColor: 'primary.main',
                    },
                  }}
                >
                  {/* Task name + description */}
                  <Box>
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        mb: { xs: 1, md: 0 },
                      }}
                    >
                      <Typography variant='body2' fontWeight={700}>
                        {task.name}
                      </Typography>
                      {/* Mobile Status */}
                      <Box sx={{ display: { xs: 'block', md: 'none' } }}>
                        <ProgressStateTag state={task.userProgress.state} />
                      </Box>
                    </Box>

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
                    {/* Tags */}
                    <Box sx={{ mt: 1 }}>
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

                  {/* Difficulty, Rating, Status - Container for mobile */}
                  <Box
                    sx={{
                      display: { xs: 'flex', md: 'contents' },
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      width: '100%',
                      mt: { xs: 1, md: 0 },
                    }}
                  >
                    {/* Difficulty */}
                    <Box
                      textAlign={{ xs: 'left', md: 'right' }}
                      sx={{ minWidth: { xs: 'fit-content', md: 'auto' } }}
                    >
                      <DifficultyTag difficulty={task.difficulty} />
                    </Box>

                    {/* Rating */}
                    <Box
                      textAlign='right'
                      sx={{
                        display: 'flex',
                        justifyContent: { xs: 'center', md: 'flex-end' },
                        flexGrow: { xs: 1, md: 0 },
                      }}
                    >
                      <Rating
                        size='small'
                        value={task.rating}
                        precision={0.5}
                        readOnly
                      />
                    </Box>

                    {/* Desktop Status */}
                    <Box
                      textAlign='right'
                      sx={{
                        display: { xs: 'none', md: 'block' },
                      }}
                    >
                      <ProgressStateTag state={task.userProgress.state} />
                    </Box>
                  </Box>
                </ListItemButton>
              </ButtonBase>
              <Divider />
            </React.Fragment>
          );
        })}
      </List>
    </>
  );
}
