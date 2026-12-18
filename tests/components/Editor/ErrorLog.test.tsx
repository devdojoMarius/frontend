import '../../__mocks__/i18next';
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import CodeError from '../../../src/components/Code/ErrorLog';

vi.mock('../../../src/components/Code/CodeUtils', () => ({
  formatArguments: (arg: unknown): string => String(arg),
}));

describe('CodeError', () => {
  it('renders the error log title', () => {
    render(<CodeError errors={[]} />);
    expect(screen.getByText('title')).toBeDefined();
  });

  it('displays "no errors" message when errors array is empty', () => {
    render(<CodeError errors={[]} />);
    expect(screen.getByText('noErrors')).toBeDefined();
  });

  it('renders multiple error entries correctly', () => {
    const errors = [
      {
        input: [1, 'bad'],
        type: 'TypeError',
        message: 'Unexpected type',
      },
      {
        input: [],
        type: 'SyntaxError',
        message: 'Missing semicolon',
      },
    ];

    render(<CodeError errors={errors} />);

    expect(screen.getByText('1')).toBeDefined();
    expect(screen.getByText('bad')).toBeDefined();

    expect(screen.getByText('TypeError')).toBeDefined();
    expect(screen.getByText('Unexpected type')).toBeDefined();
    expect(screen.getByText('SyntaxError')).toBeDefined();
    expect(screen.getByText('Missing semicolon')).toBeDefined();
  });
});
