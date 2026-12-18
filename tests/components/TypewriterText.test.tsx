import '../__mocks__/i18next';
import { act, render, screen } from '@testing-library/react';
import { describe, it, vi, expect, beforeEach, afterAll } from 'vitest';
import TypewriterText from '../../src/components/TypewriterText';
import { useTranslation } from 'react-i18next';

function dirtyWorkaround(steps: number, delay = 100): void {
  for (let i = 0; i < steps; i++) {
    act(() => {
      vi.advanceTimersByTime(delay);
    });
  }
}

describe('TypewriterText', () => {
  const { t } = useTranslation();

  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterAll(() => {
    vi.useRealTimers();
  });

  it('should start typing the text character by character', () => {
    render(
      <TypewriterText typingSpeed={100} loop={false} dataTestId='text'>
        {t('Test')}
      </TypewriterText>,
    );
    expect(screen.getByTestId('text-cursor')).not.toBeNull();

    dirtyWorkaround(4);

    expect(screen.getByTestId('text-content')).not.toBeNull();
    expect(screen.getByTestId('text-content').innerHTML).toBe('Test');
  });

  it('should delete the text if loop is true', () => {
    render(
      <TypewriterText
        typingSpeed={100}
        deletingSpeed={50}
        pause={10}
        loop={true}
        dataTestId='text2'
      >
        {t('Hi')}
      </TypewriterText>,
    );

    dirtyWorkaround(2);
    expect(screen.getByTestId('text2-content').innerHTML).toBe('Hi');
    dirtyWorkaround(1);
    dirtyWorkaround(2, 50);
    expect(screen.getByTestId('text2-content').innerHTML).toBe('');
  });

  it('should not delete the text if loop is false', () => {
    render(
      <TypewriterText
        typingSpeed={100}
        deletingSpeed={50}
        pause={200}
        loop={false}
        dataTestId='text3'
      >
        {t('OK')}
      </TypewriterText>,
    );

    dirtyWorkaround(2);
    expect(screen.getByTestId('text3-content').innerHTML).toBe('OK');
    dirtyWorkaround(2);
    expect(screen.getByTestId('text3-content').innerHTML).toBe('OK');
  });
});
