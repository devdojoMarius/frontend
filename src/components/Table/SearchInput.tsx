import { Box, TextField } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { ChangeEvent, ReactNode } from 'react';

interface SearchInputProps {
  label: string;
  onChange: (value: string) => void;
}

export default function SearchInput({
  label,
  onChange,
}: SearchInputProps): ReactNode {
  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    onChange(e.target.value);
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-end', mb: 2 }}>
      <SearchIcon sx={{ color: 'action.active', mr: 1, my: 0.5 }} />
      <TextField
        id='search-input'
        variant='standard'
        label={label}
        onChange={handleChange}
      />
    </Box>
  );
}
