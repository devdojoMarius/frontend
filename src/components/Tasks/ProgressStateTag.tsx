import { Chip, useTheme } from '@mui/material';
import { ReactNode } from 'react';
import { TaskProgressState } from '../../types';

interface ProgressStateTagProps {
  state: TaskProgressState;
}

export default function ProgressStateTag({
  state,
}: ProgressStateTagProps): ReactNode {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const styleMap: Record<TaskProgressState, { textColor: string }> = {
    [TaskProgressState.NOT_STARTED]: {
      textColor: isDark ? '#b0b0b0' : '#424242',
    },
    [TaskProgressState.RUNNING]: {
      textColor: isDark ? '#64b5f6' : '#1565c0',
    },
    [TaskProgressState.FINISHED]: {
      textColor: isDark ? '#81c784' : '#2e7d32',
    },
  };

  const { textColor } = styleMap[state];

  return (
    <Chip
      label={state.replace('_', ' ')}
      size='small'
      sx={{
        backgroundColor: 'transparent',
        color: textColor,
        fontWeight: '600',
        borderRadius: '12px',
        paddingX: 1.5,
        paddingY: 0.5,
        border: `1px solid ${textColor}44`,
        textTransform: 'capitalize',
      }}
    />
  );
}
