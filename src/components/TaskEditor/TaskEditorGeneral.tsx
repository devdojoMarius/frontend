import {
  Autocomplete,
  Box,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Switch,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import { ReactNode } from 'react';
import { FormDataTaskEditorType } from '../../types/FormDataTaskEditorType';
import {
  Control,
  Controller,
  FieldErrors,
  UseFormRegister,
} from 'react-hook-form';
import { taskDifficulties } from '../../types';
import { useTranslation } from 'react-i18next';
import MarkdownEditor from '../MarkdownEditor';

function getDifficultyColor(key: string): 'success' | 'warning' | 'error' {
  if (key === 'easy') return 'success';
  if (key === 'medium') return 'warning';
  return 'error';
}

interface TaskEditorGeneralProps {
  control: Control<FormDataTaskEditorType>;
  register: UseFormRegister<FormDataTaskEditorType>;
  errors: FieldErrors<FormDataTaskEditorType>;
  getDescriptions: string;
}

export default function TaskEditorGeneral({
  control,
  register,
  errors,
  getDescriptions,
}: TaskEditorGeneralProps): ReactNode {
  const { t } = useTranslation();

  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 2,
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: 'stretch',
          mb: 2,
        }}
      >
        <TextField
          label={t('label.title')}
          {...register('title')}
          error={!!errors.title}
          helperText={errors.title?.message}
          sx={{ width: '100%' }}
        />

        <Box sx={{ flexBasis: '100%' }}>
          <Typography>{t('label.description')}</Typography>
          <Box
            sx={{
              border: 1,
              borderColor: errors.description ? 'error.main' : 'divider',
              borderRadius: 1,
              minHeight: '200px',
            }}
          >
            <Controller
              name='description'
              control={control}
              render={({ field }) => (
                <MarkdownEditor
                  readonly={false}
                  onChange={field.onChange}
                  description={field.value || getDescriptions}
                />
              )}
            />
          </Box>
          {errors.description && (
            <Typography color='error' variant='caption'>
              {errors.description.message}
            </Typography>
          )}
        </Box>
        <FormControl error={!!errors.difficulty} sx={{ minWidth: 250 }}>
          <Typography sx={{ mb: 1 }}>{t('label.difficulty')}</Typography>

          <Controller
            name='difficulty'
            control={control}
            render={({ field }) => (
              <ToggleButtonGroup
                value={field.value}
                exclusive
                onChange={(_, value) => {
                  if (value !== null) {
                    field.onChange(value);
                  }
                }}
                size='small'
              >
                {taskDifficulties.map((d) => {
                  const difficultyKey = d.toLowerCase();

                  return (
                    <ToggleButton
                      key={d}
                      value={d}
                      color={getDifficultyColor(difficultyKey)}
                      sx={{ px: 2 }}
                    >
                      {t(`difficulty.${difficultyKey}`)}
                    </ToggleButton>
                  );
                })}
              </ToggleButtonGroup>
            )}
          />

          {errors.difficulty && (
            <FormHelperText>{errors.difficulty.message}</FormHelperText>
          )}
        </FormControl>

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
              label={t('label.active')}
            />
          )}
        />

        <FormControl fullWidth error={!!errors.tags}>
          <Controller
            name='tags'
            control={control}
            render={({ field }) => (
              <Autocomplete
                multiple
                freeSolo
                options={[]}
                value={Array.isArray(field.value) ? field.value : []}
                onChange={(_, newValue) => {
                  const preparedValue = newValue.map((tag) => tag.trim());
                  field.onChange(preparedValue);
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label={t('exerciseTable.head.tags')}
                    placeholder={t('label.selectTags')}
                    error={!!errors.tags}
                  />
                )}
              />
            )}
          />
          {errors.tags && (
            <FormHelperText>
              {errors.tags.message ||
                (Array.isArray(errors.tags) &&
                  (errors.tags as { message?: string }[]).find((e) => e.message)
                    ?.message)}
            </FormHelperText>
          )}
        </FormControl>
      </Box>
    </Box>
  );
}
