import { render, screen, cleanup } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import BoxLoader from '../../src/components/BoxLoader';

const theme = createTheme();

afterEach(() => {
  cleanup();
});

describe('BoxLoader', () => {
  it('renders the loader', () => {
    render(
      <ThemeProvider theme={theme}>
        <BoxLoader />
      </ThemeProvider>,
    );
    expect(screen.getByRole('progressbar')).toBeDefined();
  });
});
