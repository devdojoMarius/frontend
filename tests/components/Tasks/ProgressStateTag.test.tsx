import { cleanup, render, screen } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import ProgressStateTag from '../../../src/components/Tasks/ProgressStateTag';
import { TaskProgressState } from '../../../src/types';
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme();

const renderComponent = (state: TaskProgressState): void => {
  render(
    <ThemeProvider theme={theme}>
      <ProgressStateTag state={state} />
    </ThemeProvider>,
  );
};

afterEach(() => {
  cleanup();
});

describe('ProgressStateTag', () => {
  it('renders correctly for NOT_STARTED state', () => {
    renderComponent(TaskProgressState.NOT_STARTED);
    expect(screen.getByText(/not started/i)).toBeDefined();
  });

  it('renders correctly for RUNNING state', () => {
    renderComponent(TaskProgressState.RUNNING);
    expect(screen.getByText(/running/i)).toBeDefined();
  });

  it('renders correctly for FINISHED state', () => {
    renderComponent(TaskProgressState.FINISHED);
    expect(screen.getByText(/finished/i)).toBeDefined();
  });
});
