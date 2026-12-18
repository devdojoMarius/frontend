import '../../__mocks__/i18next';
import { render, screen } from '@testing-library/react';
import CodeLog from '../../../src/components/Code/CodeLog';
import { describe, it, expect, vi } from 'vitest';

vi.mock('../../../src/components/Code/CodeUtils', () => {
  return {
    formatArguments: (arg: unknown): string => String(arg),
  };
});

describe('CodeLog', () => {
  it('renders multiple log entries correctly', () => {
    const logs = [
      { input: [1, 'test'], entry: 'result1' },
      { input: ['a', true], entry: 'result2' },
    ];

    render(<CodeLog logs={logs} />);

    // Ensure brackets and each value are rendered
    expect(screen.getByText('1')).toBeDefined();
    expect(screen.getByText('test')).toBeDefined();
    expect(screen.getByText('result1')).toBeDefined();
    expect(screen.getByText('a')).toBeDefined();
    expect(screen.getByText('true')).toBeDefined();
    expect(screen.getByText('result2')).toBeDefined();
  });
});
