/* eslint-disable i18next/no-literal-string */
import { render, screen, cleanup } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { InfoBox } from '../../src/components/InfoBox';

const theme = createTheme();

afterEach(() => {
  cleanup();
});

describe('InfoBox', () => {
  it('displays the passed content', () => {
    render(
      <ThemeProvider theme={theme}>
        <InfoBox>Test Message</InfoBox>
      </ThemeProvider>,
    );
    expect(screen.getByText('Test Message')).toBeDefined();
  });

  it('has role region', () => {
    render(
      <ThemeProvider theme={theme}>
        <InfoBox>Content</InfoBox>
      </ThemeProvider>,
    );
    expect(screen.getByRole('region')).toBeDefined();
  });
});
