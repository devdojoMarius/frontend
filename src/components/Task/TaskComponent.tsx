import { Alert, Box, Button, Paper, Tooltip } from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import SaveIcon from '@mui/icons-material/Save';
import { TestRun } from './hooks/useTaskCompile';
import { Task } from './hooks/useTaskData';
import CodeEditor from '../Code/CodeEditor';
import { useTranslation } from 'react-i18next';
import { ReactNode } from 'react';
import UnitTable from './UnitTable';
import { useWebSocket } from '../../client/websocket/useWebSocket';

export function TaskComponent(props: {
  task: Task;
  taskId: string;
  taskCompleted: boolean;
  code: string;
  setCode: (v: string) => void;
  onSave: () => void;
  onCompile: () => void;
  compiling: boolean;
  response?: TestRun;
}): ReactNode {
  const {
    task,
    taskCompleted,
    code,
    setCode,
    onSave,
    onCompile,
    compiling,
    response,
  } = props;
  const { t } = useTranslation();
  const { isConnected } = useWebSocket();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      {response?.taskComplete ||
        (taskCompleted && (
          <Box py={2}>
            <Alert severity='success'>{t('code.completed')}</Alert>
          </Box>
        ))}

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          flexGrow: 1,
          minHeight: 0,
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '400px' }}>
          <Paper
            elevation={3}
            sx={{
              p: 2,
              borderRadius: 2,
              mb: 2,
              flexGrow: 1,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Tooltip title='Strg + P'>
                <Button
                  startIcon={<PlayArrowIcon />}
                  variant='contained'
                  onClick={onCompile}
                  disabled={compiling || !isConnected()}
                >
                  {t('code.compile')}
                </Button>
              </Tooltip>

              {!taskCompleted && (
                <Tooltip title='Strg + S'>
                  <Button
                    startIcon={<SaveIcon />}
                    variant='text'
                    onClick={onSave}
                    disabled={compiling || !isConnected()}
                  >
                    {t('code.save')}
                  </Button>
                </Tooltip>
              )}

              {taskCompleted && t('code.alreadyComplete')}
            </Box>

            <CodeEditor
              value={code}
              onChange={(content) => {
                setCode(content);
              }}
            />
          </Paper>
        </Box>

        <UnitTable
          tests={task.unitTests.map((t) => ({
            input: t.input.map((arg) => arg.value),
            output: t.output,
          }))}
          results={response?.results.map((r) => ({
            input: r.input,
            output: r.output,
            logs: r.logs,
            errors: r.errors.map((e) => ({
              type: e.type,
              message: e.message ?? '',
            })),
            compileTimeMs: r.compileTimeMs,
            runTimeMs: r.runTimeMs,
            pass: r.pass,
          }))}
        />
      </Box>
    </Box>
  );
}
