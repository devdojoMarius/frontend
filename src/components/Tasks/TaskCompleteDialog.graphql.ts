import { gql } from '@apollo/client';
import { TaskDifficulty } from '../../types';

export const GET_NEXT_TASK = gql`
  query NextTask($input: GetNextTask!) {
    nextTask(input: $input) {
      id
      name
      difficulty
      description
    }
  }
`;

export const SET_TASK_RATING = gql`
  mutation SetTaskRating($input: SetTaskRating!) {
    setTaskRating(input: $input)
  }
`;

export interface NextTask {
  id: string;
  name: string;
  difficulty: TaskDifficulty;
  description: string;
}

export interface NextTaskData {
  nextTask: NextTask;
}

export interface SetTaskRatingInput {
  taskId: string;
  userId: string;
  rating: number;
}

export interface SetTaskRatingVars {
  input: SetTaskRatingInput;
}

export interface SetTaskRatingData {
  setTaskRating: boolean;
}
