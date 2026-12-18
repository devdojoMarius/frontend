import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import SearchField from '../../src/components/SearchField';

describe('SearchField', () => {
  const placeholder = 'Search by name or description';

  it('should render with placeholder and value', () => {
    render(
      <SearchField
        dataTestId={'render'}
        value='Test'
        onChange={() => {
          /**/
        }}
        placeholder={placeholder}
      />,
    );
    const input = screen.getByTestId('render-input');
    expect(input).not.toBeNull();
  });

  it('should show clear button when there is input and clear on click', () => {
    const handleChange = vi.fn();
    render(
      <SearchField
        dataTestId='searchFieldShowClear'
        value='something'
        onChange={handleChange}
        placeholder={placeholder}
      />,
    );
    const clearButton = screen.queryByTestId(
      'searchFieldShowClear-clear-button',
    );
    expect(clearButton).not.toBeNull();

    //eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    fireEvent.click(clearButton!);
    expect(handleChange).toHaveBeenCalledWith('');
  });

  it('should not show clear button when input is empty', () => {
    render(
      <SearchField
        dataTestId='searchFieldNoClear'
        value=''
        onChange={() => {
          /**/
        }}
        placeholder={placeholder}
      />,
    );
    const clearButton = screen.queryByTestId('searchFieldNoClear-clear-button');
    expect(clearButton).toBeNull();
  });

  it('should render start adornment (search icon)', () => {
    render(
      <SearchField
        dataTestId='searchFieldSearchIcon'
        value=''
        onChange={() => {
          /**/
        }}
      />,
    );
    const searchIcon = screen.getByTestId('searchFieldSearchIcon-icon');
    expect(searchIcon).not.toBeNull();
  });
});
