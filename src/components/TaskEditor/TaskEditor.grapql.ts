import { gql } from '@apollo/client';
import { TaskDifficulty } from '../../types';

interface UnitTestInput {
  type: 'INPUT';
  value: unknown;
  variant?: string;
}

interface UnitTestOutput {
  type: 'OUTPUT' | 'THROWABLE';
  value: unknown;
  variant?: string;
}

interface UnitTest {
  input: UnitTestInput[];
  output: UnitTestOutput;
}

export interface TaskData {
  id: string;
  name: string;
  description: string;
  difficulty: TaskDifficulty;
  template: string;
  complete: string;
  tags: string[];
  unitTests: UnitTest[];
  active: boolean;
}

export interface GetTaskQueryData {
  task: TaskData;
}

export const CREATE_TASK = gql`
  mutation CreateTask($input: CreateTaskInput!) {
    createTask(input: $input) {
      id
      name
      description
      template
      complete
      tags
      unitTests {
        input {
          type
          value
          variant
        }
        output {
          type
          value
          variant
        }
      }
      active
    }
  }
`;

export const UPDATE_TASK = gql`
  mutation UpdateTask($input: UpdateTaskInput!) {
    updateTask(input: $input) {
      id
      name
      description
      difficulty
      template
      complete
      tags
      unitTests {
        input {
          type
          value
          variant
        }
        output {
          type
          value
          variant
        }
      }
      active
    }
  }
`;

export const GET_TASK = gql`
  query Task($input: GetTask!) {
    task(input: $input) {
      id
      name
      description
      difficulty
      template
      complete
      tags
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
      active
    }
  }
`;
