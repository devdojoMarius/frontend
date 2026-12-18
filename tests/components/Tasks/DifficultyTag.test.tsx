import { cleanup, render, screen } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import DifficultyTag from '../../../src/components/Tasks/DifficultyTag';
import { TaskDifficulty } from '../../../src/types';
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme();

const renderComponent = (difficulty: TaskDifficulty): void => {
  render(
    <ThemeProvider theme={theme}>
      <DifficultyTag difficulty={difficulty} />
    </ThemeProvider>,
  );
};

afterEach(() => {
  cleanup();
});

describe('DifficultyTag', () => {
  it('renders correctly for EASY difficulty', () => {
    renderComponent(TaskDifficulty.EASY);
    const chip = screen.getByText('Easy');
    expect(chip).toBeDefined();
  });

  it('renders correctly for MEDIUM difficulty', () => {
    renderComponent(TaskDifficulty.MEDIUM);
    expect(screen.getByText('Medium')).toBeDefined();
  });

  it('renders correctly for HARD difficulty', () => {
    renderComponent(TaskDifficulty.HARD);
    expect(screen.getByText('Hard')).toBeDefined();
  });
});
