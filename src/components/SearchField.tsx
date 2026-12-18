import {
  TextField,
  InputAdornment,
  IconButton,
  TextFieldProps,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import { ReactNode } from 'react';

interface SearchFieldProps extends Omit<TextFieldProps, 'onChange' | 'value'> {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  dataTestId?: string;
}

export default function SearchField({
  value,
  onChange,
  placeholder = 'Search...',
  dataTestId = 'search-field',
  ...props
}: SearchFieldProps): ReactNode {
  return (
    <TextField
      data-testid={`${dataTestId}-input`}
      variant='outlined'
      fullWidth
      size='small'
      margin='normal'
      value={value}
      onChange={(e) => {
        onChange(e.target.value);
      }}
      placeholder={placeholder}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment
              position='start'
              data-testid={`${dataTestId}-start-icon`}
            >
              <SearchIcon
                color='action'
                fontSize='small'
                data-testid={`${dataTestId}-icon`}
              />
            </InputAdornment>
          ),
          endAdornment: value && (
            <InputAdornment
              position='end'
              data-testid={`${dataTestId}-clear-wrapper`}
            >
              <IconButton
                aria-label='Clear search'
                onClick={() => {
                  onChange('');
                }}
                edge='end'
                size='small'
                data-testid={`${dataTestId}-clear-button`}
              >
                <ClearIcon fontSize='small' />
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
      sx={{
        marginTop: '6px', // to center in parent
        borderRadius: '25px',
        '& .MuiOutlinedInput-root': {
          borderRadius: '25px',
        },
      }}
      {...props}
    />
  );
}
