/* eslint-disable @typescript-eslint/restrict-template-expressions */
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Chip,
  IconButton,
  Stack,
  TextField,
  Typography,
  ToggleButton,
  ToggleButtonGroup,
  Button,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import {
  Control,
  Controller,
  FieldErrors,
  useFieldArray,
  UseFormRegister,
  UseFormWatch,
  UseFormSetValue,
} from 'react-hook-form';
import { ReactNode, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { FormDataTaskEditorType } from '../../types/FormDataTaskEditorType';

interface UnitTestFormProps {
  control: Control<FormDataTaskEditorType>;
  register: UseFormRegister<FormDataTaskEditorType>;
  errors: FieldErrors<FormDataTaskEditorType>;
  testIndex: number;
  removeUnitTest: (index: number) => void;
  watch: UseFormWatch<FormDataTaskEditorType>;
  setValue: UseFormSetValue<FormDataTaskEditorType>;
  expanded: boolean;
  onToggle: () => void;
}

export default function UnitTestForm({
  control,
  register,
  errors,
  testIndex,
  removeUnitTest,
  watch,
  setValue,
  expanded,
  onToggle,
}: UnitTestFormProps): ReactNode {
  const { t } = useTranslation();

  const {
    fields: inputFields,
    append,
    remove,
  } = useFieldArray({
    control,
    name: `unitTests.${testIndex}.input`,
  });

  const outputType = watch(`unitTests.${testIndex}.output.type`);

  const inputPreview = watch(`unitTests.${testIndex}.input`).map(
    (i: { value: string }) => String(i.value),
  );

  const outputValuePreview = String(
    watch(`unitTests.${testIndex}.output.value`),
  );

  const outputVariantPreview = String(
    watch(`unitTests.${testIndex}.output.variant`),
  );

  const outputPreviewText = useMemo(() => {
    if (outputType === 'THROWABLE') {
      const type = outputVariantPreview.trim();
      const msg = outputValuePreview.trim();

      if (type && msg) return `${type}: ${msg}`;
      if (type) return type;
      if (msg) return msg;
      return '...';
    }

    return outputValuePreview.trim() || '...';
  }, [outputType, outputVariantPreview, outputValuePreview]);

  return (
    <Accordion expanded={expanded} onChange={onToggle}>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Stack
          direction='row'
          alignItems='center'
          justifyContent='space-between'
          width='100%'
          spacing={2}
        >
          <Typography fontWeight='bold'>
            {t('taskPageCreate.test.title', { number: testIndex + 1 })}
          </Typography>

          <Stack direction='row' spacing={1} alignItems='center'>
            <Chip
              size='small'
              label={
                outputType === 'THROWABLE'
                  ? t('taskPageCreate.value.throwable')
                  : t('taskPageCreate.value.output')
              }
              color={outputType === 'THROWABLE' ? 'warning' : 'primary'}
              variant='outlined'
            />

            <Typography
              variant='body2'
              sx={{
                fontFamily: 'monospace',
                maxWidth: 300,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {/* eslint-disable-next-line i18next/no-literal-string */}[
              {inputPreview.join(', ')}] → {outputPreviewText}
            </Typography>

            <IconButton
              size='small'
              color='error'
              onClick={(e) => {
                e.stopPropagation();
                removeUnitTest(testIndex);
              }}
            >
              <DeleteForeverIcon />
            </IconButton>
          </Stack>
        </Stack>
      </AccordionSummary>

      <AccordionDetails>
        <Stack spacing={3}>
          {/* INPUTS */}
          <Typography fontWeight='bold'>
            {t('taskPageCreate.test.input')}
          </Typography>

          {inputFields.map((field, inputIndex) => (
            <Stack
              key={field.id}
              direction='row'
              spacing={1}
              alignItems='center'
            >
              <TextField
                size='small'
                fullWidth
                label={t('taskPageCreate.test.input')}
                placeholder='z.B. [1,2,3] oder 5 oder "text"'
                {...register(
                  `unitTests.${testIndex}.input.${inputIndex}.value`,
                )}
                error={
                  !!errors.unitTests?.[testIndex]?.input?.[inputIndex]?.value
                }
                helperText={
                  errors.unitTests?.[testIndex]?.input?.[inputIndex]?.value
                    ?.message
                }
              />

              {inputFields.length > 1 && (
                <IconButton
                  size='small'
                  color='error'
                  onClick={() => {
                    remove(inputIndex);
                  }}
                >
                  <DeleteForeverIcon />
                </IconButton>
              )}
            </Stack>
          ))}

          <Button
            size='small'
            startIcon={<AddCircleOutlineIcon />}
            onClick={() => {
              append({ type: 'INPUT', value: '' });
            }}
          >
            {t('taskPageCreate.test.addInput')}
          </Button>

          {/* OUTPUT TYPE */}
          <Typography fontWeight='bold'>
            {t('taskPageCreate.test.output')}
          </Typography>

          <Controller
            control={control}
            name={`unitTests.${testIndex}.output.type`}
            render={({ field }) => (
              <ToggleButtonGroup
                value={field.value}
                exclusive
                onChange={(_, value) => {
                  if (value === null) return;

                  // ✅ Type switch
                  field.onChange(value);

                  // ✅ Cleanup when switching modes
                  if (value === 'OUTPUT') {
                    // OUTPUT => variant not needed
                    setValue(`unitTests.${testIndex}.output.variant`, '');
                  } else if (value === 'THROWABLE') {
                    // THROWABLE => keep value as message, but ensure it’s a string
                    // optional: clear old output value if you want:
                    // setValue(`unitTests.${testIndex}.output.value`, '');
                    // and ensure variant exists:
                    const currentVariant = String(
                      watch(`unitTests.${testIndex}.output.variant`),
                    );
                    if (!currentVariant.trim()) {
                      setValue(
                        `unitTests.${testIndex}.output.variant`,
                        'RuntimeException',
                      );
                    }
                  }
                }}
                size='small'
              >
                <ToggleButton value='OUTPUT' color='primary'>
                  <CheckCircleIcon sx={{ mr: 1 }} fontSize='small' />
                  {t('taskPageCreate.value.output')}
                </ToggleButton>

                <ToggleButton value='THROWABLE' color='warning'>
                  <ErrorIcon sx={{ mr: 1 }} fontSize='small' />
                  {t('taskPageCreate.value.throwable')}
                </ToggleButton>
              </ToggleButtonGroup>
            )}
          />

          {/* THROWABLE TYPE */}
          {outputType === 'THROWABLE' && (
            <TextField
              size='small'
              fullWidth
              label={t('taskPageCreate.test.errorType')}
              placeholder='z.B. NullPointerException'
              {...register(`unitTests.${testIndex}.output.variant`)}
            />
          )}

          {/* OUTPUT VALUE / THROWABLE MESSAGE */}
          <TextField
            size='small'
            fullWidth
            label={
              outputType === 'THROWABLE'
                ? t('taskPageCreate.test.errorMessage', 'Fehlermeldung')
                : t('taskPageCreate.test.output')
            }
            placeholder='z.B. [1,2,3] oder 5 oder "text"'
            {...register(`unitTests.${testIndex}.output.value`)}
            error={!!errors.unitTests?.[testIndex]?.output?.value}
            helperText={errors.unitTests?.[testIndex]?.output?.value?.message}
          />
        </Stack>
      </AccordionDetails>
    </Accordion>
  );
}
