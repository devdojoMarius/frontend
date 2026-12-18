import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import TypewriterText from '../components/TypewriterText.tsx';

export default function NotFound(): ReactNode {
  const navigate = useNavigate();
  const { t } = useTranslation();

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
        404
      </TypewriterText>
      <Typography variant='h4' sx={{ mt: 2, mb: 1 }}>
        {t('notFound.header')}
      </Typography>
      <Typography variant='body1' color='text.secondary' sx={{ mb: 4 }}>
        {t('notFound.description')}
      </Typography>
      <Button
        variant='outlined'
        size='large'
        onClick={() => {
          void navigate('/');
        }}
      >
        {t('notFound.buttonText')}
      </Button>
    </Box>
  );
}
