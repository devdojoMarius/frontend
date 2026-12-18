import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { SnackbarBox } from '../../../src/components/Snackbar';

describe('SnackbarBox', () => {
  it('should render children correctly', () => {
    //eslint-disable-next-line i18next/no-literal-string
    render(<SnackbarBox>Test Message</SnackbarBox>);
    expect(screen.getByText('Test Message')).not.toBeNull();
  });
});
