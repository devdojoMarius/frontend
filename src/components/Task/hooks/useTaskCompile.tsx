import { useCallback, useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { SnackbarBox, useSnackbar } from '../../../components/Snackbar';

import { useWebSocketSubscription } from '../../../client/websocket/useWebSocketSubscription';
import { restClient } from '../../../client/rest/restClient';

export interface TestError {
  type: string;
  message?: string | null;
}
export interface TestRunResult {
  input: unknown[];
  output: unknown;
  logs: string[];
  compileTimeMs: number;
  runTimeMs: number;
  pass: boolean;
  errors: TestError[];
}
export interface TestRun {
  id: string;
  taskComplete: boolean;
  taskScore: number;
  results: TestRunResult[];
}

interface CompileParams {
  code: string;
  taskId?: string;
  languageId?: string;
  unitTests?: unknown[];
}

export interface UseTaskCompileResult {
  compile: (params: CompileParams) => Promise<void>;
  compiling: boolean;
  waitingForWs: boolean;
  response?: TestRun;
  showCompleteDialog: boolean;
  reset: () => void;
  setShowCompleteDialog: React.Dispatch<React.SetStateAction<boolean>>;
}

export function useTaskCompile(): UseTaskCompileResult {
  const { t } = useTranslation();
  const { addSnackbar } = useSnackbar();

  const [compiling, setCompiling] = useState(false);
  const [waitingForWs, setWaitingForWs] = useState(false);
  const [response, setResponse] = useState<TestRun | undefined>();
  const [showCompleteDialog, setShowCompleteDialog] = useState(false);

  const wsTimeoutRef = useRef<number | null>(null);
  const runTokenRef = useRef(0);

  const clearWsTimeout = useCallback(() => {
    if (wsTimeoutRef.current) {
      clearTimeout(wsTimeoutRef.current);
      wsTimeoutRef.current = null;
    }
  }, []);

  const onWs = useCallback(
    (payload: string) => {
      if (!waitingForWs) return;

      try {
        const body = JSON.parse(payload) as TestRun;

        clearWsTimeout();
        setResponse(body);
        setCompiling(false);
        setWaitingForWs(false);
        setShowCompleteDialog(body.taskComplete);

        addSnackbar(
          <SnackbarBox severity='success'>
            {t('code.snackbar.compileCode')}
          </SnackbarBox>,
        );
      } catch (e) {
        console.error('[WS] invalid payload', payload, e);
      }
    },
    [waitingForWs, clearWsTimeout, addSnackbar, t],
  );

  useWebSocketSubscription('/user/queue/tasks', onWs);

  const compile = useCallback(
    async ({ code, taskId, languageId, unitTests }: CompileParams) => {
      runTokenRef.current += 1;
      const myToken = runTokenRef.current;

      setResponse(undefined);
      setCompiling(true);
      setWaitingForWs(true);
      setShowCompleteDialog(false);

      try {
        if (taskId) {
          await restClient.post(
            `/api/v1/code/exercises?taskId=${encodeURIComponent(taskId)}`,
            code,
            {
              headers: { 'Content-Type': 'text/plain' },
            },
          );
        } else {
          await restClient.post(
            `/api/v1/code/exercises/raw`,
            {
              payload: code,
              languageId,
              unitTests,
            },
            {
              headers: { 'Content-Type': 'application/json' },
            },
          );
        }

        const maxDuration = 10_000;

        clearWsTimeout();
        wsTimeoutRef.current = window.setTimeout(() => {
          if (runTokenRef.current !== myToken) return;

          setWaitingForWs(false);
          setCompiling(false);

          addSnackbar(
            <SnackbarBox severity='warning'>
              {t('code.snackbar.compileCodeWarning')}
            </SnackbarBox>,
          );
        }, maxDuration);
      } catch (err) {
        clearWsTimeout();
        setWaitingForWs(false);
        setCompiling(false);

        if (axios.isAxiosError(err) && err.response?.status === 429) {
          addSnackbar(
            <SnackbarBox severity='warning'>
              {t('code.snackbar.compileCodeRateLimit')}
            </SnackbarBox>,
          );
          return;
        }

        addSnackbar(
          <SnackbarBox severity='error'>
            {t('code.snackbar.compileCodeError')}
          </SnackbarBox>,
        );
      }
    },
    [addSnackbar, t, clearWsTimeout],
  );

  const reset = (): void => {
    setResponse(undefined);
  };

  useEffect(() => {
    return (): void => {
      clearWsTimeout();
    };
  }, [clearWsTimeout]);

  return {
    compile,
    compiling,
    waitingForWs,
    response,
    showCompleteDialog,
    setShowCompleteDialog,
    reset,
  };
}
