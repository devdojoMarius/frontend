import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';

import {
  SnackbarProvider,
  useSnackbar,
} from '../../../src/components/Snackbar';
import { ReactNode } from 'react';

describe('SnackbarProvider', () => {
  it('renders children', () => {
    render(
      <SnackbarProvider>
        {/* eslint-disable-next-line i18next/no-literal-string*/}
        <div data-testid='child'>Hello</div>
      </SnackbarProvider>,
    );
    expect(screen.getByTestId('child')).not.toBeNull();
  });

  it('throws error when useSnackbar is used outside of provider', () => {
    const BrokenComponent = (): ReactNode => {
      useSnackbar(); // should throw
      return null;
    };

    expect(() => render(<BrokenComponent />)).toThrow(
      'useSnackbar must be used within a SnackbarProvider',
    );
  });
});
