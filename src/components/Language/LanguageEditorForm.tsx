import { Stack, Button } from '@mui/material';
import { useForm } from 'react-hook-form';
import LanguageEditorGeneral from './LanguageEditorGeneral';
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export interface LanguageFormValues {
  name: string;
  description: string;
  active: boolean;
}

interface Props {
  defaultValues: LanguageFormValues;
  onSubmit: (values: LanguageFormValues) => Promise<void>;
}

export default function LanguageEditorForm({
  defaultValues,
  onSubmit,
}: Props): React.ReactNode {
  const { t } = useTranslation();
  const {
    control,
    register,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LanguageFormValues>({
    defaultValues,
  });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  return (
    <form
      onSubmit={(e) => {
        void handleSubmit(onSubmit)(e);
      }}
    >
      <Stack spacing={3}>
        <LanguageEditorGeneral
          control={control}
          register={register}
          errors={errors}
        />

        <Button
          type='submit'
          variant='contained'
          disabled={isSubmitting}
          sx={{ width: 'fit-content' }}
        >
          {t('label.save')}
        </Button>
      </Stack>
    </form>
  );
}
