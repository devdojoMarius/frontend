import {
  Box,
  Button,
  Chip,
  FormControlLabel,
  InputAdornment,
  Switch,
  TextField,
  Typography,
} from '@mui/material';
import React, { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { GET_TASKS, TasksData, TasksVars } from './TaskOverview.graphql';
import { useQuery } from '@apollo/client';
import SearchIcon from '@mui/icons-material/Search';
import {
  taskDifficulties,
  TaskDifficulty,
  TaskProgressState,
} from '../../types';
import {
  TaskDifficultyRank,
  TaskProgressStateRank,
} from '../../types/taskTypes';
import { GraphQLErrorHandler } from '../GraphQLErrorHandler';
import '@mdxeditor/editor/style.css';
import TaskListSkeleton from './TaskListSkeleton';
import TaskList from './TaskList';

interface TaskTabProps {
  languageId: string;
}

export default function TaskTab({ languageId }: TaskTabProps): ReactNode {
  const { t } = useTranslation();
  const [search, setSearch] = React.useState('');
  const [selectedDifficulties, setSelectedDifficulties] = React.useState<
    TaskDifficulty[]
  >([]);
  const [selectedTags, setSelectedTags] = React.useState<string[]>([]);
  const [showFinished, setShowFinished] = React.useState(true);

  const { data, loading, error } = useQuery<TasksData, TasksVars>(GET_TASKS, {
    variables: { languageId },
  });

  const allTags = React.useMemo(() => {
    if (!data?.tasks) return [];
    return Array.from(new Set(data.tasks.flatMap((task) => task.tags)));
  }, [data?.tasks]);

  const tasks = React.useMemo(() => {
    if (!data?.tasks) return [];

    const q = search.toLowerCase().trim();

    return data.tasks
      .map((task) => ({
        ...task,
        ...task.userProgress,
      }))

      .filter((task) => {
        const matchesSearch =
          !q ||
          task.name.toLowerCase().includes(q) ||
          task.description.toLowerCase().includes(q) ||
          task.tags.some((tag) => tag.toLowerCase().includes(q));

        const matchesDifficulty =
          selectedDifficulties.length === 0 ||
          selectedDifficulties.includes(task.difficulty);

        const matchesTags =
          selectedTags.length === 0 ||
          selectedTags.every((tag) => task.tags.includes(tag));

        const matchesFinished =
          showFinished || task.state !== TaskProgressState.FINISHED;

        return (
          matchesSearch && matchesDifficulty && matchesTags && matchesFinished
        );
      })

      .sort((a, b) => {
        const stateDiff =
          TaskProgressStateRank[a.state] - TaskProgressStateRank[b.state];
        if (stateDiff !== 0) return stateDiff;

        return (
          TaskDifficultyRank[a.difficulty] - TaskDifficultyRank[b.difficulty]
        );
      });
  }, [data?.tasks, search, selectedDifficulties, selectedTags, showFinished]);

  if (!loading && (!data || data.tasks.length === 0)) {
    return (
      <Box
        sx={{
          height: '100%',
          minHeight: 300,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          px: 2,
        }}
      >
        <Typography variant='body2' color='text.secondary' align='center'>
          {t('tasks.noTasks')}
        </Typography>
      </Box>
    );
  }

  if (error) {
    return <GraphQLErrorHandler error={error} />;
  }

  return (
    <Box
      sx={{
        paddingBottom: 2,
      }}
    >
      <Box
        sx={{
          px: 2,
          py: 1.5,
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
        }}
      >
        {/* Row 1: Suche + Toggle */}
        <Box
          sx={{
            display: 'flex',
            gap: 2,
            alignItems: 'center',
          }}
        >
          <TextField
            fullWidth
            size='small'
            placeholder={t('tasks.search')}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position='start'>
                    <SearchIcon fontSize='small' />
                  </InputAdornment>
                ),
              },
            }}
          />

          <FormControlLabel
            sx={{ whiteSpace: 'nowrap' }}
            control={
              <Switch
                size='small'
                checked={showFinished}
                onChange={(e) => {
                  setShowFinished(e.target.checked);
                }}
              />
            }
            label={
              <Typography variant='caption'>
                {t('tasks.showFinished')}
              </Typography>
            }
          />
        </Box>

        {/* Row 2: Difficulty Chips + Reset */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            flexWrap: 'wrap',
          }}
        >
          {taskDifficulties.map((difficulty) => {
            const active = selectedDifficulties.includes(difficulty);

            return (
              <Chip
                key={difficulty}
                size='small'
                clickable
                label={t(`difficulty.${difficulty.toLowerCase()}`)}
                color={active ? 'primary' : 'default'}
                variant={active ? 'filled' : 'outlined'}
                onClick={() => {
                  setSelectedDifficulties((prev) =>
                    prev.includes(difficulty)
                      ? prev.filter((d) => d !== difficulty)
                      : [...prev, difficulty],
                  );
                }}
              />
            );
          })}

          {/* Spacer */}
          <Box sx={{ flexGrow: 1 }} />

          <Button
            size='small'
            color='inherit'
            onClick={() => {
              setSearch('');
              setSelectedDifficulties([]);
              setSelectedTags([]);
              setShowFinished(true);
            }}
          >
            {t('tasks.resetFilter')}
          </Button>
        </Box>

        {/* Row 3: Tag Chips */}
        {allTags.length > 0 && (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              flexWrap: 'wrap',
              pt: 0.5,
            }}
          >
            {allTags.map((tag) => {
              const active = selectedTags.includes(tag);

              return (
                <Chip
                  key={tag}
                  size='small'
                  clickable
                  label={tag}
                  color={active ? 'secondary' : 'default'}
                  variant={active ? 'filled' : 'outlined'}
                  onClick={() => {
                    setSelectedTags((prev) =>
                      prev.includes(tag)
                        ? prev.filter((t) => t !== tag)
                        : [...prev, tag],
                    );
                  }}
                />
              );
            })}
          </Box>
        )}
      </Box>
      {loading && <TaskListSkeleton />}
      {!loading && tasks.length === 0 && (
        <Box
          sx={{
            height: '100%',
            minHeight: 300,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            px: 2,
          }}
        >
          <Typography variant='body2' color='text.secondary' align='center'>
            {t('tasks.noFilterTasks')}
          </Typography>
        </Box>
      )}
      {!loading && tasks.length !== 0 && <TaskList tasks={tasks} />}
    </Box>
  );
}
