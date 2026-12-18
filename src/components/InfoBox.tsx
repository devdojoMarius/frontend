import { Box, Paper } from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { ReactNode } from 'react';

interface InfoBoxParams {
  children: ReactNode;
}

export function InfoBox({ children }: InfoBoxParams): ReactNode {
  return (
    <Paper
      elevation={3}
      sx={(theme) => ({
        p: 3,
        mb: 4,
        borderRadius: 3,
        background:
          theme.palette.mode === 'dark'
            ? `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${theme.palette.background.paper} 60%, #2a3a4a 100%)`
            : `linear-gradient(135deg, ${theme.palette.background.paper} 0%, #EEF2F6 100%)`,
        color: theme.palette.text.primary,
        display: 'flex',
        gap: 2,
        alignItems: 'center',
      })}
      role='region'
    >
      <InfoOutlinedIcon
        sx={(theme) => ({
          fontSize: 36,
          flexShrink: 0,
          color: theme.palette.text.primary,
          mt: '4px',
        })}
        aria-hidden='true'
      />
      <Box>{children}</Box>
    </Paper>
  );
}
