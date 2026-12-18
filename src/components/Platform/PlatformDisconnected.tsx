import { Box, Typography } from '@mui/material';
import CloudOffIcon from '@mui/icons-material/CloudOff';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

export function PlatformDisconnected(): ReactNode {
  const { t } = useTranslation();

  return (
    <Box
      display='flex'
      flexDirection='column'
      alignItems='center'
      justifyContent='center'
      height='100%'
      textAlign='center'
      px={3}
      color='text.secondary'
    >
      <CloudOffIcon sx={{ fontSize: 72, mb: 2 }} />

      <Typography variant='h6' gutterBottom>
        {t('notConnected.header')}
      </Typography>

      <Typography variant='body2'>
        {t('notConnected.line1')}
        <br />
        {t('notConnected.line2')}
      </Typography>
    </Box>
  );
}
