import { render, screen } from '@testing-library/react';
import CompileModal from '../../../src/components/Code/CompileModal';
import { describe, it, expect } from 'vitest';

describe('CompileModal', () => {
  it('renders loading UI when open is true', () => {
    render(<CompileModal open={true} />);

    expect(screen.getByText('Code wird kompiliert...')).toBeDefined();
  });
});
