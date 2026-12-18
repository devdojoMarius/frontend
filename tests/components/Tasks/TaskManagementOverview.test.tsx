import React from 'react';
import { cleanup, render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, afterEach, vi } from 'vitest';
import { TaskManagementOverview } from '../../../src/components/TaskEditor/TaskManagementOverview';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { MemoryRouter } from 'react-router-dom';

vi.mock('../../../src/components/Navigation/BreadcrumbsNav', () => ({
  default: (): React.ReactNode => (
    <div data-testid='breadcrumbs'>{'Breadcrumbs'}</div>
  ),
}));

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: (): typeof mockNavigate => mockNavigate,
  };
});

const mockHasRole = vi.fn();
vi.mock('../../../src/context/useUser', () => ({
  useUser: (): { hasRole: typeof mockHasRole } => ({
    hasRole: mockHasRole,
  }),
}));

vi.mock('../../../src/components/Code/LanguageTabs', () => ({
  default: ({
    contentMap,
  }: {
    contentMap: (props: { id: string }) => React.ReactNode;
  }): React.ReactElement => (
    <div data-testid='language-tabs'>{contentMap({ id: 'lang-1' })}</div>
  ),
}));

vi.mock(
  '../../../src/components/TaskEditor/TaskManagementOverviewList',
  () => ({
    TaskManagementOverviewList: ({
      languageId,
    }: {
      languageId: string;
    }): React.ReactElement => (
      <div data-testid='task-list'>{`List for ${languageId}`}</div>
    ),
  }),
);

// Mock useTranslation
vi.mock('react-i18next', () => ({
  useTranslation: (): { t: (key: string) => string } => ({
    t: (key: string) => key,
  }),
}));

const theme = createTheme();

const renderComponent = (): ReturnType<typeof render> => {
  return render(
    <MemoryRouter>
      <ThemeProvider theme={theme}>
        <TaskManagementOverview />
      </ThemeProvider>
    </MemoryRouter>,
  );
};

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe('TaskManagementOverview', () => {
  it('renders correctly', () => {
    renderComponent();
    expect(screen.getByText('management.tasks.title')).toBeDefined();
    expect(screen.getByTestId('breadcrumbs')).toBeDefined();
    expect(screen.getByTestId('language-tabs')).toBeDefined();
    expect(screen.getByTestId('task-list')).toBeDefined();
    expect(screen.getByText('label.create')).toBeDefined();
  });

  it('updates search term', () => {
    renderComponent();
    const searchInput = screen.getByPlaceholderText('tasks.search');
    fireEvent.change(searchInput, { target: { value: 'test search' } });
    expect((searchInput as HTMLInputElement).value).toBe('test search');
  });

  it('create button navigates to correct path with language id', () => {
    renderComponent();
    const createButton = screen.getByText('label.create');
    fireEvent.click(createButton);
    expect(mockNavigate).toHaveBeenCalledWith('/p/tasks/-?languageId=lang-1');
  });
});
