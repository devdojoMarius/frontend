import { Chip, useTheme } from '@mui/material';
import {
  PersonOutline,
  Person,
  School,
  HistoryEdu,
  Shield,
} from '@mui/icons-material';
import { ReactNode } from 'react';
import { UserRole } from '../../types';

interface RoleTagProps {
  role: UserRole;
}

export default function RoleTag({ role }: RoleTagProps): ReactNode {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const styleMap: Record<UserRole, { textColor: string; icon: ReactNode }> = {
    [UserRole.GUEST]: {
      textColor: isDark ? '#b0b0b0' : '#424242',
      icon: <PersonOutline sx={{ fontSize: 16 }} />,
    },
    [UserRole.USER]: {
      textColor: isDark ? '#64b5f6' : '#1565c0',
      icon: <Person sx={{ fontSize: 16 }} />,
    },
    [UserRole.STUDENT]: {
      textColor: isDark ? '#81c784' : '#2e7d32',
      icon: <School sx={{ fontSize: 16 }} />,
    },
    [UserRole.PROFESSOR]: {
      textColor: isDark ? '#ffb74d' : '#e65100',
      icon: <HistoryEdu sx={{ fontSize: 16 }} />,
    },
    [UserRole.ADMIN]: {
      textColor: isDark ? '#ef9a9a' : '#c62828',
      icon: <Shield sx={{ fontSize: 16 }} />,
    },
  };

  const { textColor, icon } = styleMap[role];

  return (
    <Chip
      icon={icon}
      label={`${role.charAt(0)}${role.slice(1).toLowerCase()}`}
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
        '& .MuiChip-icon': {
          color: textColor,
          marginLeft: '4px',
        },
      }}
    />
  );
}
