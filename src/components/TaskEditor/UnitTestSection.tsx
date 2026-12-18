import { Box, Button, Stack, Typography } from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import {
  Control,
  FieldErrors,
  useFieldArray,
  UseFormRegister,
  UseFormSetValue,
  UseFormWatch,
} from 'react-hook-form';
import { FormDataTaskEditorType } from '../../types/FormDataTaskEditorType';
import { ReactNode, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import UnitTestForm from './UnitTestForm';

interface UnitTestSectionProps {
  control: Control<FormDataTaskEditorType>;
  register: UseFormRegister<FormDataTaskEditorType>;
  errors: FieldErrors<FormDataTaskEditorType>;
  watch: UseFormWatch<FormDataTaskEditorType>;
  setValue: UseFormSetValue<FormDataTaskEditorType>;
}

export default function UnitTestSection({
  control,
  register,
  errors,
  watch,
  setValue,
}: UnitTestSectionProps): ReactNode {
  const { t } = useTranslation();

  const {
    fields: unitTestFields,
    append,
    remove,
  } = useFieldArray({
    control,
    name: 'unitTests',
  });

  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const handleAdd = (): void => {
    append({
      input: [{ type: 'INPUT', value: '' }],
      output: { type: 'OUTPUT', value: '' },
    });

    setExpandedIndex(unitTestFields.length);
  };

  useEffect(() => {
    if (unitTestFields.length === 0) {
      setExpandedIndex(null);
    }
  }, [unitTestFields.length]);

  return (
    <>
      <Typography variant='h5' mb={3}>
        {t('taskPageCreate.tests')}
      </Typography>

      {typeof errors.unitTests?.message === 'string' && (
        <Typography variant='body2' color='error' mb={2}>
          {errors.unitTests.message}
        </Typography>
      )}

      <Stack spacing={2}>
        {unitTestFields.map((field, index) => (
          <UnitTestForm
            key={field.id}
            control={control}
            register={register}
            errors={errors}
            testIndex={index}
            removeUnitTest={remove}
            watch={watch}
            setValue={setValue}
            expanded={expandedIndex === index}
            onToggle={() => {
              setExpandedIndex((prev) => (prev === index ? null : index));
            }}
          />
        ))}
      </Stack>

      <Box textAlign='center' mt={3}>
        <Button
          variant='outlined'
          startIcon={<AddCircleOutlineIcon />}
          onClick={handleAdd}
        >
          {t('taskPageCreate.test.add')}
        </Button>
      </Box>
    </>
  );
}
