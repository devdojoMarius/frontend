import { ReactNode, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Paper,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';
import { Resolver, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuth } from '../../context/AuthProvider';
import { authStore } from '../../context/authStore';
import { LocaleSwitcher } from '../../locale';
import { restClient } from '../../client/rest/restClient';
import axios from 'axios';

type JwtResponse = {
  token: string;
};

type Props = {
  onLoginSuccess: () => void;
};

export default function Login({ onLoginSuccess }: Props): ReactNode {
  const { setAccessToken } = useAuth();
  const { t } = useTranslation();
  const [openToast, setOpenToast] = useState(false);

  const schema = z.object({
    username: z.string().min(1, { message: t('error.username.required') }),
    password: z.string().min(1, { message: t('error.password.required') }),
  });

  type FormData = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<FormData>({
    resolver: zodResolver(schema) as Resolver<FormData>,
  });

  const onSubmit = async (data: FormData): Promise<void> => {
    try {
      const res = await restClient.post<JwtResponse>(
        '/api/login',
        {
          username: data.username
            .toLowerCase()
            .replace('@hdm-stuttgart.de', ''),
          password: data.password,
        },
        { withCredentials: true },
      );

      setAccessToken(res.data.token);
      authStore.setAccessToken(res.data.token);
      onLoginSuccess();
    } catch (err: unknown) {
      setOpenToast(true);

      if (axios.isAxiosError(err) && err.response?.status === 401) {
        setError('root', {
          message: t('error.login.invalidCredentials'),
        });
      } else {
        setError('root', {
          message: t('error.login.defaultError'),
        });
      }
    }
  };

  return (
    <Paper
      elevation={1}
      sx={{
        width: '100%',
        maxWidth: 510,
        p: 3,
        borderRadius: 3,
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
      }}
    >
      {/* Error Toast */}
      {errors.root && (
        <Snackbar
          open={openToast}
          autoHideDuration={6000}
          onClose={() => {
            setOpenToast(false);
          }}
        >
          <Alert severity='error' variant='filled'>
            {errors.root.message}
          </Alert>
        </Snackbar>
      )}

      {/* Title */}
      <Box>
        <Typography variant='h4' fontWeight={600}>
          {t('loginPage.title')}
        </Typography>

        <Typography variant='body2' color='text.secondary'>
          {t('loginPage.subtitle', {
            defaultValue: 'Sign in with your HdM account',
          })}
        </Typography>
      </Box>

      {/* Security / LDAP Hint */}
      <Alert severity='info' variant='outlined'>
        <Typography variant='h5'>{t('loginPage.hint.title')}</Typography>
        <Typography variant='body2'>{t('loginPage.hint.how')}</Typography>
        <Typography variant='body2' sx={{ pt: 2 }}>
          {t('loginPage.hint.data')}
        </Typography>
      </Alert>

      {/* Form */}
      <Box
        component='form'
        onSubmit={(e) => {
          void handleSubmit(onSubmit)(e);
        }}
      >
        <Stack spacing={2}>
          <TextField
            label={t('label.username')}
            {...register('username')}
            error={!!errors.username}
            helperText={errors.username?.message}
            fullWidth
          />

          <TextField
            label={t('label.password')}
            type='password'
            {...register('password')}
            error={!!errors.password}
            helperText={errors.password?.message}
            fullWidth
          />

          <Button
            type='submit'
            variant='contained'
            size='large'
            fullWidth
            disabled={isSubmitting}
          >
            {t('loginPage.buttonText')}
          </Button>

          <LocaleSwitcher />
        </Stack>
      </Box>
    </Paper>
  );
}
