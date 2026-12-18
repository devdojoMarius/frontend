import '../../__mocks__/i18next';
import { mockUseQuery } from '../../__mocks__/mockUseQuery';
import { render, screen } from '@testing-library/react';
import LanguageTabs from '../../../src/components/Code/LanguageTabs';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ReactNode } from 'react';

vi.mock('../../../src/components/GraphQLErrorHandler', () => ({
  GraphQLErrorHandler: ({ error }: { error: Error }): ReactNode => (
    <div>{`Error: ${error.message}`}</div>
  ),
}));

vi.mock('../../../src/components/BoxLoader', () => ({
  default: (): ReactNode => <div data-testid='loader' />,
}));

const renderComponent = (): ReturnType<typeof render> =>
  render(
    <LanguageTabs
      contentMap={({ id, value }) => (
        <div data-testid='content'>{`${id}:${value}`}</div>
      )}
    />,
  );

beforeEach(() => {
  vi.resetAllMocks();
});

describe('LanguageTabs', () => {
  it('shows loading state initially', () => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    mockUseQuery.mockReturnValue({
      data: undefined,
      loading: true,
      error: undefined,
    });

    renderComponent();

    expect(screen.getByTestId('loader')).toBeDefined();
  });

  it('renders language tabs and default content correctly', async () => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    mockUseQuery.mockReturnValue({
      data: {
        languages: [
          { id: '1', languageName: 'Java' },
          { id: '2', languageName: 'Python' },
        ],
      },
      loading: false,
      error: undefined,
    });
    renderComponent();

    const javaTab = await screen.findByRole('tab', { name: 'Java' });
    expect(javaTab).toBeDefined();
    const pythonTab = await screen.findByRole('tab', { name: 'Python' });
    expect(pythonTab).toBeDefined();
  });

  it('renders error state when query fails', () => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    mockUseQuery.mockReturnValue({
      data: undefined,
      loading: false,
      error: new Error('Query failed'),
    });

    renderComponent();

    expect(screen.getByText('Error: Query failed')).toBeDefined();
  });

  it('renders "noLanguages" text when languages list is empty', () => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    mockUseQuery.mockReturnValue({
      data: { languages: [] },
      loading: false,
      error: undefined,
    });

    renderComponent();

    expect(screen.getByText('noLanguages')).toBeDefined();
  });
});
