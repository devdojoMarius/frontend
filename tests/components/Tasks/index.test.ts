import { describe, it, expect } from 'vitest';
import * as TasksComponents from '../../../src/components/Tasks';
import DifficultyTag from '../../../src/components/Tasks/DifficultyTag';
import ProgressStateTag from '../../../src/components/Tasks/ProgressStateTag';

describe('Tasks Components Index', () => {
  it('exports DifficultyTag', () => {
    expect(TasksComponents.DifficultyTag).toBe(DifficultyTag);
  });

  it('exports ProgressStateTag', () => {
    expect(TasksComponents.ProgressStateTag).toBe(ProgressStateTag);
  });
});
