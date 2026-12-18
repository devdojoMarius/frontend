import { ApolloError, gql, useQuery } from '@apollo/client';
import { useMemo } from 'react';
import { TaskProgressState } from '../../../types/taskTypes';

const GET_TASK = gql`
  query GetTask($taskId: ID!, $userId: ID) {
    task(input: { taskId: $taskId }) {
      name
      description
      template
      complete
      unitTests {
        input {
          type
          variant
          value
        }
        output {
          type
          variant
          value
        }
      }
      userProgress(userId: $userId) {
        input
        state
        score
      }
      language {
        id
        languageName
      }
    }
  }
`;

export interface TestArgument {
  type: string;
  variant?: string | null;
  value: unknown;
}
export interface TaskUnitTest {
  input: TestArgument[];
  output: TestArgument;
}
export interface TaskUserProgress {
  input: string;
  state: TaskProgressState;
  score: number;
}
export interface Task {
  name: string;
  description: string;
  template: string;
  complete: string;
  unitTests: TaskUnitTest[];
  userProgress: TaskUserProgress;
  language: { id: string; languageName: string };
}
interface GetTaskData {
  task: Task;
}

export interface UseTaskDataResult {
  task?: Task;
  loading: boolean;
  error?: ApolloError;
  taskCompleted: boolean;
  initialCode: string;
}

export function useTaskData(taskId?: string): UseTaskDataResult {
  const { data, loading, error } = useQuery<GetTaskData>(GET_TASK, {
    variables: { taskId },
    skip: !taskId,
  });

  const task = data?.task;

  const taskCompleted = task?.userProgress.state === TaskProgressState.FINISHED;

  const initialCode = useMemo(() => {
    if (!task) return '';
    const saved = task.userProgress.input.trim();
    return saved ? task.userProgress.input : task.template || '';
  }, [task]);

  return {
    task,
    loading,
    error,
    taskCompleted,
    initialCode,
  };
}
