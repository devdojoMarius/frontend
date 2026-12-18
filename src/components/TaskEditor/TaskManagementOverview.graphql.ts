import { gql } from '@apollo/client';
import { TaskDifficulty } from '../../types';

const GET_TASKS = gql`
  query Tasks($languageId: ID) {
    tasks(input: { languageId: $languageId }) {
      id
      name
      difficulty
      description
      active
      tags
    }
  }
`;

export { GET_TASKS };

export interface Task {
  id: string;
  name: string;
  difficulty: TaskDifficulty;
  description: string;
  active: boolean;
  tags: string[];
}

export interface TasksData {
  tasks: Task[];
}

export interface TasksVars {
  languageId: string;
}
