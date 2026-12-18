import '../__mocks__/i18next';
import { describe, it, vi, beforeEach, expect } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import ProfessorOverviewPage from '../../src/page/professor/ProfessorOverviewPage';
import { render, screen } from '@testing-library/react';

const renderComponent = (): void => {
  render(
    <BrowserRouter>
      <ProfessorOverviewPage />
    </BrowserRouter>,
  );
};

beforeEach(() => {
  vi.clearAllMocks();
});

describe('ProfessorOverviewPage', () => {
  it('renders the page title', () => {
    renderComponent();
    expect(
      screen.getByRole('heading', { level: 1, name: 'title' }),
    ).toBeDefined();
  });

  it('renders the tasks card', () => {
    renderComponent();
    expect(screen.getByText('management.overview.tasks.title')).toBeDefined();
    expect(
      screen.getByText('management.overview.tasks.description'),
    ).toBeDefined();
  });
});
