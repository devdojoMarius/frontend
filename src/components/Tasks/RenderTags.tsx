import { Box, Chip } from '@mui/material';
import { ReactNode } from 'react';

export function renderTags(tags: string[]): ReactNode {
  return (
    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', maxWidth: '300px' }}>
      {tags.map((tag, index) => (
        <Chip key={index} label={tag} />
      ))}
    </Box>
  );
}
