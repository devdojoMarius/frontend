import { ReactNode } from 'react';
import { useUser } from '../context/useUser';
import { Box, Typography } from '@mui/material';
import { TypewriterText } from '../components';
import { useTranslation } from 'react-i18next';

export default function AppBootstrapPage({
  children,
}: {
  children: React.ReactNode;
}): ReactNode {
  const { t } = useTranslation();
  const { loading } = useUser();

  if (loading) {
    return (
      <Box
        sx={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
        }}
      >
        <TypewriterText
          variant='h1'
          sx={{ fontWeight: '900', letterSpacing: '0.2em' }}
          typingSpeed={200}
          deletingSpeed={80}
          pause={1500}
          loop
        >
          {t('appName')}
        </TypewriterText>
        <Typography variant='h4' sx={{ mt: 2, mb: 1 }}>
          {t('loading')}
        </Typography>
      </Box>
    );
  }

  return <>{children}</>;
}
