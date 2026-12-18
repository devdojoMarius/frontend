import {
  Box,
  FormControlLabel,
  Paper,
  Switch,
  TextField,
  Typography,
} from '@mui/material';
import {
  Controller,
  Control,
  FieldErrors,
  UseFormRegister,
} from 'react-hook-form';
import MarkdownEditor from '../MarkdownEditor';
import { LanguageFormValues } from './LanguageEditorForm';
import { useTranslation } from 'react-i18next';
import { ReactNode } from 'react';

function getCounterColor(hasError: boolean, length: number): string {
  if (hasError) return 'error.main';
  if (length > 1800) return 'warning.main';
  return 'text.secondary';
}

interface Props {
  control: Control<LanguageFormValues>;
  register: UseFormRegister<LanguageFormValues>;
  errors: FieldErrors<LanguageFormValues>;
}

export default function LanguageEditorGeneral({
  control,
  register,
  errors,
}: Props): ReactNode {
  const { t } = useTranslation(undefined, {
    keyPrefix: 'admin.programmingLanguage.dialog',
  });

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant='h5' mb={4}>
        {t('general')}
      </Typography>

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
        }}
      >
        {/* Name */}
        <TextField
          label={t('name')}
          fullWidth
          {...register('name', {
            required: t('nameRequired'),
            maxLength: {
              value: 200,
              message: t('nameMaxLength'),
            },
          })}
          error={Boolean(errors.name)}
          helperText={errors.name?.message}
        />

        {/* Active Switch */}
        <Controller
          name='active'
          control={control}
          render={({ field }) => (
            <FormControlLabel
              control={
                <Switch
                  checked={field.value}
                  onChange={(e) => {
                    field.onChange(e.target.checked);
                  }}
                />
              }
              label={t('active')}
            />
          )}
        />

        {/* Markdown Description */}
        <Box>
          <Typography mb={1}>{t('description')}</Typography>

          <Controller
            name='description'
            control={control}
            rules={{
              required: t('descriptionRequired'),
              maxLength: {
                value: 2000,
                message: t('descriptionMaxLength'),
              },
            }}
            render={({ field }) => {
              const length = field.value.length;
              const hasError = Boolean(errors.description);

              return (
                <>
                  <Box
                    sx={{
                      border: 1,
                      borderColor: hasError ? 'error.main' : 'divider',
                      borderRadius: 1,
                      minHeight: 200,
                      transition: 'border-color 0.2s',
                    }}
                  >
                    <MarkdownEditor
                      readonly={false}
                      onChange={field.onChange}
                      description={field.value}
                    />
                  </Box>

                  {/* Helper Text / Counter */}
                  <Typography
                    variant='caption'
                    sx={{
                      mt: 0.5,
                      display: 'block',
                      color: getCounterColor(hasError, length),
                    }}
                  >
                    {errors.description?.message ??
                      t('characters', { count: length })}
                  </Typography>
                </>
              );
            }}
          />
        </Box>
      </Box>
    </Paper>
  );
}
