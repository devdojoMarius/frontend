import { cleanup, render, screen } from '@testing-library/react';
import { describe, it, expect, afterEach, vi } from 'vitest';
import { TaskDescription } from '../../../src/components/Task/TaskDescription';
import { UserRole } from '../../../src/types';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '../../../src/context/ThemeContext';

// Mock useUser
const mockHasRole = vi.fn();
vi.mock('../../../src/context/useUser', () => ({
  useUser: (): { hasRole: typeof mockHasRole } => ({
    hasRole: mockHasRole,
  }),
}));

vi.mock('react-i18next', () => ({
  useTranslation: (): { t: (key: string) => string } => ({
    t: (key: string): string => key,
  }),
}));

interface TaskDescriptionProps {
  name: string;
  description: string;
  language: string;
  taskId: string;
  languageId: string;
}

const renderComponent = (
  props: TaskDescriptionProps,
): ReturnType<typeof render> => {
  return render(
    <MemoryRouter>
      <ThemeProvider>
        <TaskDescription {...props} />
      </ThemeProvider>
    </MemoryRouter>,
  );
};

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe('TaskDescription', () => {
  const defaultProps = {
    name: 'Test Task',
    description: 'This is a test task description',
    language: 'JavaScript',
    taskId: 'task-123',
    languageId: 'lang-123',
  };

  it('renders task name and description correctly', () => {
    mockHasRole.mockReturnValue(false);
    renderComponent(defaultProps);
    expect(screen.getByText('Test Task')).toBeDefined();
    expect(screen.getByText('This is a test task description')).toBeDefined();
  });

  it('renders edit button for admin user', () => {
    mockHasRole.mockReturnValue(true);
    renderComponent(defaultProps);
    expect(screen.getByText('edit')).toBeDefined();
    expect(mockHasRole).toHaveBeenCalledWith([
      UserRole.ADMIN,
      UserRole.PROFESSOR,
    ]);
  });

  it('does not render edit button for non-admin user', () => {
    mockHasRole.mockReturnValue(false);
    renderComponent(defaultProps);
    expect(screen.queryByText('edit')).toBeNull();
  });

  it('edit button links to correct path', () => {
    mockHasRole.mockReturnValue(true);
    renderComponent(defaultProps);
    const link = screen.getByRole('link');
    expect(link.getAttribute('href')).toBe(
      '/p/tasks/-/task-123?languageId=lang-123',
    );
  });
});
