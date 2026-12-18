import Box from '@mui/material/Box';
import { useTheme } from '@mui/material/styles';
import { ReactNode } from 'react';

export default function BoxLoader(): ReactNode {
  const theme = useTheme();

  const baseColor = theme.palette.primary.main;
  const overlayColor = theme.palette.primary.light;
  const contrastText = theme.palette.primary.dark;

  return (
    <Box
      role='progressbar'
      sx={{
        position: 'relative',
        width: '48px',
        height: '48px',
        backgroundColor: baseColor,
        color: contrastText,
        transform: 'rotateX(65deg) rotate(45deg)',
        animation: 'loader-3d-layers 1s linear infinite alternate',
        borderRadius: '4px',
        '&::after': {
          content: '""',
          position: 'absolute',
          inset: 0,
          backgroundColor: overlayColor,
          opacity: 0.7,
          animation: 'loader-3d-overlay 1s linear infinite alternate',
          borderRadius: '4px',
        },
        '@keyframes loader-3d-layers': {
          '0%': {
            boxShadow: '0px 0px 0 0px',
          },
          '90%, 100%': {
            boxShadow: '20px 20px 0 -4px',
          },
        },
        '@keyframes loader-3d-overlay': {
          '0%': {
            transform: 'translate(0, 0) scale(1)',
          },
          '100%': {
            transform: 'translate(-25px, -25px) scale(1)',
          },
        },
      }}
    />
  );
}
