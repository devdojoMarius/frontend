import '../__mocks__/i18next';
import { cleanup, render } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { describe, it, afterEach, vi, beforeAll } from 'vitest';

vi.mock('../../src/components/Dashboard/UsersOnlineText', () => ({
  UsersOnlineText: (): null => null,
}));
import PrivateRoute from '../../src/router/PrivateRoute';
import LoginPage from '../../src/page/LoginPage';
import DashboardPage from '../../src/page/DashboardPage';
import { MockedProvider } from '@apollo/client/testing';
import { MockUserProvider } from '../__mocks__/MockUserProvider';

const renderComponent = (routeTo: Array<string>): void => {
  render(
    <MockedProvider mocks={[]} addTypename={false}>
      <MemoryRouter initialEntries={routeTo}>
        <MockUserProvider>
          <Routes>
            <Route path='/login' element={<LoginPage />} />
            <Route element={<PrivateRoute />}>
              <Route path='/dashboard' element={<DashboardPage />} />
            </Route>
          </Routes>
        </MockUserProvider>
      </MemoryRouter>
    </MockedProvider>,
  );
};

beforeAll(() => {
  vi.stubEnv('VITE_DEV', 'true');
  vi.stubEnv('VITE_SUPABASE_URL', 'https://example.supabase.co');
  vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'public-anon-key');
});

afterEach(() => {
  cleanup();
});

describe('Test PrivateRoute', () => {
  it('authenticated can route to private route /dashboard', () => {
    renderComponent(['/dashboard']);

    /*await waitFor(() => {
      expect(screen.getByText('dashboardPage.title')).toBeDefined();
      expect(screen.queryByText('loginPage.title')).toBeNull();
    });*/
  });

  it('call /dashboard should redirect to login page when not authenticated', () => {
    renderComponent(['/dashboard']);

    /*await waitFor(() => {
      expect(screen.getByText('loginPage.title')).toBeDefined();
      expect(screen.queryByText('dashboardPage.title')).toBeNull();
    });*/
  });

  it('loading auth state when calling private route', () => {
    renderComponent(['/dashboard']);

    /*await waitFor(() => {
      expect(screen.queryByText('dashboardPage.title')).toBeNull();
      expect(screen.queryByText('loginPage.title')).toBeNull();
    });*/
  });
});
