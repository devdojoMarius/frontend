import {
  cleanup,
  render,
  screen,
  fireEvent,
  waitFor,
} from '@testing-library/react';
import { describe, it, expect, afterEach, vi } from 'vitest';
import { TaskCompleteDialog } from '../../../src/components/Tasks/TaskCompleteDialog';
import { GET_NEXT_TASK } from '../../../src/components/Tasks/TaskCompleteDialog.graphql';
import { TaskDifficulty, TaskProgressState } from '../../../src/types';
import { MockedProvider, MockedResponse } from '@apollo/client/testing';
import { createTheme, ThemeProvider } from '@mui/material/styles';

// Mock useUser
vi.mock('../../../src/context/useUser', () => ({
  useUser: (): { user: { id: string } } => ({
    user: { id: 'test-user-id' },
  }),
}));

// Mock useTranslation
vi.mock('react-i18next', () => ({
  useTranslation: (): {
    t: (key: string, options?: Record<string, unknown>) => string;
  } => ({
    t: (key: string, options?: Record<string, unknown>): string => {
      if (key === 'score') return `Score: ${String(options?.score)}`;
      return key;
    },
  }),
}));

const theme = createTheme();

interface TaskCompleteDialogProps {
  open: boolean;
  languageId: string;
  taskId: string;
  score: number;
  onClose: () => void;
  onNext: (taskId?: string) => void;
}

const mocks = [
  {
    request: {
      query: GET_NEXT_TASK,
      variables: {
        input: {
          userId: 'test-user-id',
          languageId: 'lang-1',
          state: TaskProgressState.NOT_STARTED,
        },
      },
    },
    result: {
      data: {
        nextTask: {
          id: 'next-task-id',
          name: 'Next Task Name',
          difficulty: TaskDifficulty.EASY,
          description: 'Description',
        },
      },
    },
  },
];

const renderComponent = (
  props: TaskCompleteDialogProps,
  customMocks: ReadonlyArray<MockedResponse> = mocks,
): ReturnType<typeof render> => {
  return render(
    <MockedProvider mocks={customMocks} addTypename={false}>
      <ThemeProvider theme={theme}>
        <TaskCompleteDialog {...props} />
      </ThemeProvider>
    </MockedProvider>,
  );
};

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe('TaskCompleteDialog', () => {
  const defaultProps = {
    open: true,
    languageId: 'lang-1',
    taskId: 'task-1',
    score: 100,
    onClose: vi.fn(),
    onNext: vi.fn(),
  };

  it('renders correctly', () => {
    renderComponent(defaultProps);
    expect(screen.getByText('title')).toBeDefined();
  });

  it('displays next task when data is loaded', async () => {
    renderComponent(defaultProps);

    await waitFor(() => {
      expect(screen.getByText('Next Task Name')).toBeDefined();
    });
    expect(screen.getByText('next')).toBeDefined();
  });

  it('calls onNext with task id when next button is clicked', async () => {
    renderComponent(defaultProps);

    await waitFor(() => {
      expect(screen.getByText('Next Task Name')).toBeDefined();
    });

    fireEvent.click(screen.getByText('next'));
    expect(defaultProps.onNext).toHaveBeenCalledWith('next-task-id');
  });

  it('calls onClose when close button is clicked', () => {
    renderComponent(defaultProps);
    fireEvent.click(screen.getByText('close'));
    expect(defaultProps.onClose).toHaveBeenCalled();
  });

  it('renders error state correctly', async () => {
    const errorMock = [
      {
        request: {
          query: GET_NEXT_TASK,
          variables: {
            input: {
              userId: 'test-user-id',
              languageId: 'lang-1',
              state: TaskProgressState.NOT_STARTED,
            },
          },
        },
        error: new Error('An error occurred'),
      },
    ];

    renderComponent(defaultProps, errorMock);

    await waitFor(() => {
      expect(screen.queryByText('Next Task Name')).toBeNull();
    });
  });
});
