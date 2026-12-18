import { ReactNode } from 'react';
import { Alert, AlertColor, Box, Typography } from '@mui/material';

type AppAlertBoxProps = {
  severity?: AlertColor;
  title?: string;
  children: ReactNode;
};

export const AppAlertBox = ({
  severity = 'info',
  title,
  children,
}: AppAlertBoxProps): ReactNode => {
  return (
    <Alert
      severity={severity}
      variant='standard'
      sx={(theme) => ({
        width: '100%',
        borderRadius: '12px',
        border: `1px solid ${theme.palette.divider}`,
        backgroundColor:
          theme.palette.mode === 'dark'
            ? theme.palette.background.paper
            : theme.palette.background.default,
        color: theme.palette.text.primary,

        alignItems: title ? 'flex-start' : 'center',

        '& .MuiAlert-icon': {
          color: theme.palette[severity].main,
        },

        '& .MuiAlert-message': {
          padding: 0,
          width: '100%',
        },
      })}
    >
      <Box>
        {title && (
          <Typography variant='body1' fontWeight={600} sx={{ lineHeight: 1.4 }}>
            {title}
          </Typography>
        )}

        <Typography variant='body2' sx={{ mt: title ? 0.25 : 0 }}>
          {children}
        </Typography>
      </Box>
    </Alert>
  );
};
