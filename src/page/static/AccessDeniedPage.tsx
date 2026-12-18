import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ReactNode } from 'react';
import { TypewriterText } from '../../components';

export default function AccessDeniedPage(): ReactNode {
  const navigate = useNavigate();
  const { t } = useTranslation(undefined, { keyPrefix: 'accessDenided' });

  return (
    <Box
      sx={{
        height: '100vh',
        bgcolor: 'background.default',
        color: 'text.primary',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        px: 2,
        position: 'relative',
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
        403
      </TypewriterText>
      <Typography variant='h4' sx={{ mt: 2, mb: 1 }}>
        {t('header')}
      </Typography>
      <Typography variant='body1' color='text.secondary' sx={{ mb: 4 }}>
        {t('description')}
      </Typography>
      <Button
        variant='outlined'
        size='large'
        onClick={() => {
          (navigate('/') as Promise<void>)
            .then(() => {
              /**/
            })
            .catch(() => {
              /**/
            });
        }}
      >
        {t('buttonText')}
      </Button>
    </Box>
  );
}
