import '../../__mocks__/i18next';
import { describe, it, vi, beforeEach, expect } from 'vitest';
import AdminOverview from '../../../src/components/Admin/AdminOverview.tsx';
import { BrowserRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

const renderComponent = (): void => {
  render(
    <BrowserRouter>
      <AdminOverview />
    </BrowserRouter>,
  );
};

describe('AdminOverview', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders all titles with correct titles', () => {
    renderComponent();

    expect(screen.getByText('compiler.title')).toBeDefined();
    expect(screen.getByText('gitlab.title')).toBeDefined();
    expect(screen.getByText('docs.title')).toBeDefined();
  });

  it('opens external link in new tab when external tile is clicked', async () => {
    const windowOpenSpy = vi
      .spyOn(window, 'open')
      .mockImplementation(() => null);

    renderComponent();
    const user = userEvent.setup();

    await user.click(screen.getByText('gitlab.title'));

    expect(windowOpenSpy).toHaveBeenCalledWith(
      'https://gitlab.mi.hdm-stuttgart.de/DevDojo',
      '_blank',
      'noopener,noreferrer',
    );

    windowOpenSpy.mockRestore();
  });

  it('renders exactly six tiles', () => {
    renderComponent();

    const tiles = screen.getAllByRole('button');
    expect(tiles).toHaveLength(6);
  });
});
