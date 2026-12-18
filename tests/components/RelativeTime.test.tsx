import { render, cleanup } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import RelativeTime from '../../src/components/RelativeTime';

afterEach(() => {
  cleanup();
});

describe('RelativeTime', () => {
  it('renders nothing when no timestamp is passed', () => {
    const { container } = render(
      <RelativeTime timestamp={null as unknown as Date} />,
    );
    expect(container.firstChild).toBeNull();
  });

  it('renders a span as default element', () => {
    const { container } = render(<RelativeTime timestamp={new Date()} />);
    const element = container.querySelector('span');
    expect(element).not.toBeNull();
  });

  it('uses custom className', () => {
    const { container } = render(
      <RelativeTime timestamp={new Date()} className='test-class' />,
    );
    const element = container.querySelector('.test-class');
    expect(element).not.toBeNull();
  });

  it('accepts a string as timestamp', () => {
    const { container } = render(
      <RelativeTime timestamp='2024-01-01T12:00:00Z' />,
    );
    const element = container.querySelector('span');
    expect(element).not.toBeNull();
  });

  it('accepts a number as timestamp', () => {
    const { container } = render(<RelativeTime timestamp={Date.now()} />);
    const element = container.querySelector('span');
    expect(element).not.toBeNull();
  });
});
