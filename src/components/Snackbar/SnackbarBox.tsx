import { ReactNode } from 'react';
import { AlertColor } from '@mui/material';
import { AppAlertBox } from '../AppAlertBox';

type SnackbarBoxProps = {
  severity?: AlertColor;
  title?: string;
  children: ReactNode;
};

export const SnackbarBox = ({
  severity = 'info',
  title,
  children,
}: SnackbarBoxProps): ReactNode => {
  return (
    <AppAlertBox severity={severity} title={title}>
      {children}
    </AppAlertBox>
  );
};
