import { gql } from '@apollo/client';
import { TaskDifficulty, TaskProgressState } from '../../types';

export const GET_TASKS = gql`
  query Tasks($languageId: ID, $userId: ID) {
    tasks(input: { languageId: $languageId }) {
      id
      name
      difficulty
      description
      userProgress(userId: $userId) {
        state
        score
      }
      rating
      tags
    }
  }
`;

export interface Task {
  id: string;
  name: string;
  difficulty: TaskDifficulty;
  description: string;
  userProgress: {
    state: TaskProgressState;
    score: number;
  };
  rating: number;
  active: boolean;
  tags: string[];
}

export interface TasksData {
  tasks: Task[];
}

export interface TasksVars {
  userId?: string;
  languageId: string;
}

export interface TaskListProps {
  languageId: string;
}
