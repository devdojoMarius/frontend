export enum TaskDifficulty {
  EASY = 'EASY',
  MEDIUM = 'MEDIUM',
  HARD = 'HARD',
}

export const taskDifficulties = Object.values(TaskDifficulty);

export const TaskDifficultyRank: Record<TaskDifficulty, number> = {
  EASY: 0,
  MEDIUM: 1,
  HARD: 2,
};

export enum TaskProgressState {
  NOT_STARTED = 'NOT_STARTED',
  RUNNING = 'RUNNING',
  FINISHED = 'FINISHED',
}

export const TaskProgressStateRank: Record<TaskProgressState, number> = {
  RUNNING: 0,
  NOT_STARTED: 1,
  FINISHED: 2,
};
