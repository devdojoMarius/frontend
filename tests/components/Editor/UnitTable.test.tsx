// UnitTable.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TaskUnitTest } from '../../../src/page/TaskPage';
import UnitTable from '../../../src/components/Code/UnitTable';

const mockTests: TaskUnitTest[] = [
  {
    input: [1, 2],
    output: { type: 'VALUE', value: 4567 },
  },
  {
    input: ['a'],
    output: { type: 'THROWABLE', value: 'Error' },
  },
];

const mockResults = [
  {
    input: [1, 2],
    output: 4567,
    logs: ['Running test...'],
    errors: [],
    compileTimeMs: 10,
    runTimeMs: 5,
    pass: true,
  },
  {
    input: ['a'],
    output: 'Error',
    logs: [],
    errors: [{ type: 'TypeError', message: 'Invalid input' }],
    compileTimeMs: 8,
    runTimeMs: 4,
    pass: false,
  },
];

describe('UnitTable', () => {
  it('renders unit tests with results', () => {
    render(<UnitTable tests={mockTests} results={mockResults} />);

    expect(screen.getByText('[1, 2]')).toBeDefined();
    expect(screen.getByText('["a"]')).toBeDefined();
    expect(screen.getAllByText(/pass|fail|expected/i)).toHaveLength(4);
  });

  it('renders idle state for tests without results', () => {
    render(<UnitTable tests={mockTests} results={[]} />);
    expect(screen.getAllByText(/idle/i)).toHaveLength(2);
  });
});
