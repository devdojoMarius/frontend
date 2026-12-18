import { gql, useMutation } from '@apollo/client';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSnackbar, SnackbarBox } from '../../Snackbar';
import { useUser } from '../../../context/useUser';

const UPDATE_TASK_USER_INPUT = gql`
  mutation UpdateTaskUserInput($userId: ID!, $taskId: ID!, $input: String!) {
    updateTaskUserInput(
      input: { userId: $userId, taskId: $taskId, input: $input }
    )
  }
`;

interface UseTaskEditorResult {
  code: string;
  setCode: React.Dispatch<React.SetStateAction<string>>;
  saveCode: () => Promise<void>;
}

export function useTaskEditor(params: {
  taskId?: string;
  initialCode: string;
  taskCompleted: boolean;
}): UseTaskEditorResult {
  const { user } = useUser();
  const { taskId, initialCode, taskCompleted } = params;
  const { t } = useTranslation();
  const { addSnackbar } = useSnackbar();

  const [code, setCode] = useState<string>(initialCode);

  // initialCode wechseln, wenn Task wechselt
  useEffect(() => {
    setCode(initialCode);
  }, [initialCode]);

  const [updateTaskInput] = useMutation(UPDATE_TASK_USER_INPUT);

  const saveCode = useCallback(async (): Promise<void> => {
    if (!taskId || taskCompleted) {
      addSnackbar(
        <SnackbarBox severity='info'>
          {t('code.snackbar.noCodeChange')}
        </SnackbarBox>,
      );
      return;
    }

    try {
      await updateTaskInput({
        variables: { userId: user?.id, taskId, input: code },
      });

      addSnackbar(
        <SnackbarBox severity='success'>
          {t('code.snackbar.saveCodeChange')}
        </SnackbarBox>,
      );
    } catch {
      addSnackbar(
        <SnackbarBox severity='error'>
          {t('code.snackbar.saveCodeChangeError')}
        </SnackbarBox>,
      );
    }
  }, [taskId, taskCompleted, updateTaskInput, code, addSnackbar, t]);

  // Ctrl+S Handler
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if ((event.ctrlKey || event.metaKey) && event.key === 's') {
        event.preventDefault();
        void saveCode();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return (): void => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [saveCode]);

  return { code, setCode, saveCode };
}
