import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, afterEach, vi } from 'vitest';
import { TaskManagementOverviewTable } from '../../../src/components/TaskEditor/TaskManagementOverviewTable';
import { GET_TASKS } from '../../../src/components/TaskEditor/TaskManagementOverview.graphql';
import { TaskDifficulty } from '../../../src/types';
import { MockedProvider, MockedResponse } from '@apollo/client/testing';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { MemoryRouter } from 'react-router-dom';

// Mock useTranslation
vi.mock('react-i18next', () => ({
  useTranslation: (): { t: (key: string) => string } => ({
    t: (key: string): string => key,
  }),
}));

const theme = createTheme();

const mocks = [
  {
    request: {
      query: GET_TASKS,
      variables: {
        languageId: 'lang-1',
      },
    },
    result: {
      data: {
        tasks: [
          {
            id: 'task-1',
            name: 'Task 1',
            difficulty: TaskDifficulty.EASY,
            description: 'Description 1',
            active: true,
          },
          {
            id: 'task-2',
            name: 'Task 2',
            difficulty: TaskDifficulty.HARD,
            description: 'Description 2',
            active: false,
          },
        ],
      },
    },
  },
];

const renderComponent = (
  customMocks: ReadonlyArray<MockedResponse> = mocks,
): ReturnType<typeof render> => {
  return render(
    <MockedProvider mocks={customMocks} addTypename={false}>
      <MemoryRouter>
        <ThemeProvider theme={theme}>
          <TaskManagementOverviewTable languageId='lang-1' />
        </ThemeProvider>
      </MemoryRouter>
    </MockedProvider>,
  );
};

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe('TaskManagementOverviewTable', () => {
  it('renders loading state initially', () => {
    renderComponent();
    expect(screen.getByRole('progressbar')).toBeDefined();
  });

  it('renders tasks when data is loaded', async () => {
    renderComponent();

    await waitFor(() => {
      expect(screen.getByText('Task 1')).toBeDefined();
      expect(screen.getByText('Task 2')).toBeDefined();
    });

    expect(screen.getByText('management.tasks.table.active')).toBeDefined();
    expect(screen.getByText('management.tasks.table.name')).toBeDefined();
    expect(screen.getByText('management.tasks.table.difficulty')).toBeDefined();
  });

  it('renders error state correctly', async () => {
    const errorMock = [
      {
        request: {
          query: GET_TASKS,
          variables: {
            languageId: 'lang-1',
          },
        },
        error: new Error('An error occurred'),
      },
    ];

    renderComponent(errorMock);

    await waitFor(() => {
      expect(screen.queryByText('Task 1')).toBeNull();
    });
  });

  it('renders edit button for each task', async () => {
    renderComponent();

    await waitFor(() => {
      expect(screen.getAllByTestId('EditIcon')).toHaveLength(2);
    });
  });
});
