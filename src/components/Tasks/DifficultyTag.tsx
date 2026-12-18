import { Chip, useTheme } from '@mui/material';
import { ReactNode } from 'react';
import { TaskDifficulty } from '../../types';

interface DifficultyTagProps {
  difficulty: TaskDifficulty;
}

export default function DifficultyTag({
  difficulty,
}: DifficultyTagProps): ReactNode {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const styleMap: Record<TaskDifficulty, { textColor: string }> = {
    [TaskDifficulty.EASY]: {
      textColor: isDark ? '#81c784' : '#2e7d32',
    },
    [TaskDifficulty.MEDIUM]: {
      textColor: isDark ? '#ffb74d' : '#e65100',
    },
    [TaskDifficulty.HARD]: {
      textColor: isDark ? '#ef9a9a' : '#c62828',
    },
  };

  const { textColor } = styleMap[difficulty];

  return (
    <Chip
      label={`${difficulty.charAt(0)}${difficulty.slice(1).toLowerCase()}`}
      size='small'
      sx={{
        backgroundColor: 'transparent',
        color: textColor,
        fontWeight: '600',
        borderRadius: '12px',
        paddingX: 1.5,
        paddingY: 0.5,
        border: `1px solid ${textColor}44`,
        textTransform: 'none',
      }}
    />
  );
}
