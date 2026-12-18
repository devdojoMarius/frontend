import { cleanup, render, screen } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import { renderTags } from '../../../src/components/Tasks/RenderTags';
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme();

const renderComponent = (tags: string[]): void => {
  render(<ThemeProvider theme={theme}>{renderTags(tags)}</ThemeProvider>);
};

afterEach(() => {
  cleanup();
});

describe('renderTags', () => {
  it('renders correctly with a single tag', () => {
    renderComponent(['Tag1']);
    expect(screen.getByText('Tag1')).toBeDefined();
  });

  it('renders correctly with multiple tags', () => {
    const tags = ['Tag1', 'Tag2', 'Tag3'];
    renderComponent(tags);
    tags.forEach((tag) => {
      expect(screen.getByText(tag)).toBeDefined();
    });
  });

  it('renders nothing visible when tags array is empty', () => {
    const { container } = render(
      <ThemeProvider theme={theme}>{renderTags([])}</ThemeProvider>,
    );
    expect(container.textContent).toBe('');
  });
});
