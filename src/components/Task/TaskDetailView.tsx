import { Box, Stack, Typography } from '@mui/material';
import { ReactNode } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useTaskData } from './hooks/useTaskData';
import { useTaskEditor } from './hooks/useTaskEditor';
import { useTaskCompile } from './hooks/useTaskCompile';
import { GraphQLErrorHandler } from '../GraphQLErrorHandler';
import BoxLoader from '../BoxLoader';
import BreadcrumbsNav from '../Navigation/BreadcrumbsNav';
import { TaskComponent } from './TaskComponent';
import CompileModal from '../Code/CompileModal';
import { TaskCompleteDialog } from '../Tasks/TaskCompleteDialog';
import { TaskDescription } from './TaskDescription';

export default function TaskDetailView(): ReactNode {
  const navigate = useNavigate();
  const { taskId } = useParams<{ taskId: string }>();
  const { t } = useTranslation();

  const { task, loading, error, taskCompleted, initialCode } =
    useTaskData(taskId);
  const editor = useTaskEditor({ taskId, initialCode, taskCompleted });
  const compile = useTaskCompile();

  if (!taskId) {
    return (
      <Box p={2}>
        <Typography color='error'>{t('error.loadingTasks')}</Typography>
      </Box>
    );
  }

  if (loading) {
    return (
      <Box
        display='flex'
        flexDirection='column'
        justifyContent='center'
        alignItems='center'
        height='100%'
      >
        <BoxLoader />
      </Box>
    );
  }

  if (error) return <GraphQLErrorHandler error={error} />;
  if (!task) return null;

  return (
    <Stack spacing={3}>
      <BreadcrumbsNav
        items={[
          { label: t('dashboardPage.title', 'Dashboard'), href: '/dashboard' },
          { label: t('tasks.title', 'Aufgaben'), href: '/tasks' },
          { label: task.name || t('task.title', 'Aufgabe') },
        ]}
      />

      <TaskDescription
        name={task.name}
        description={task.description}
        language={task.language.languageName}
        taskId={taskId}
        languageId={task.language.id}
      />

      <TaskComponent
        task={task}
        taskId={taskId}
        taskCompleted={taskCompleted}
        code={editor.code}
        setCode={editor.setCode}
        onSave={() => void editor.saveCode()}
        onCompile={() => void compile.compile({ code: editor.code, taskId })}
        compiling={compile.compiling}
        response={compile.response}
      />

      <CompileModal open={compile.compiling} />

      <TaskCompleteDialog
        taskId={taskId}
        languageId={task.language.id}
        open={compile.showCompleteDialog}
        score={1}
        onNext={(newTaskId?: string) => {
          compile.setShowCompleteDialog(false);
          void navigate(newTaskId ? `/tasks/${newTaskId}` : `/tasks`);
        }}
        onClose={() => {
          compile.setShowCompleteDialog(false);
        }}
      />
    </Stack>
  );
}
