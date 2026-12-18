import { Box, FormControl, Tab, Tabs, Typography } from '@mui/material';
import { ReactNode, SyntheticEvent, useState } from 'react';
import { Control, Controller } from 'react-hook-form';
import CodeEditor from '../Code/CodeEditor';
import { useTranslation } from 'react-i18next';
import { FormDataTaskEditorType } from '../../types/FormDataTaskEditorType';

interface TaskEditorImplementationProps {
  control: Control<FormDataTaskEditorType>;
  defaultValues: FormDataTaskEditorType;
}

export default function TaskEditorImplementation({
  control,
  defaultValues,
}: TaskEditorImplementationProps): ReactNode {
  const [activeTab, setActiveTab] = useState('template');
  const { t } = useTranslation();

  const tabElements = [
    { label: t('taskPageCreate.code.template'), value: 'template' },
    { label: t('taskPageCreate.code.complete'), value: 'complete' },
  ];

  return (
    <>
      <Typography variant='h5' mb={4}>
        {t('taskPageCreate.code.title')}
      </Typography>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 2,
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 2,
        }}
      >
        <Tabs
          value={activeTab}
          //@ts-expect-error MediaNight
          onChange={(e: SyntheticEvent, newValue: string) => {
            setActiveTab(newValue);
          }}
          aria-label='code-editor-tabs'
        >
          {tabElements.map(({ label, value }) => (
            <Tab key={value} label={label} value={value} />
          ))}
        </Tabs>

        {activeTab === 'template' && (
          <FormControl sx={{ height: 300 }} fullWidth>
            <Controller
              name='template'
              control={control}
              defaultValue={defaultValues.template}
              render={({ field }) => (
                <CodeEditor value={field.value} onChange={field.onChange} />
              )}
            />
          </FormControl>
        )}

        {activeTab === 'complete' && (
          <FormControl sx={{ height: 300 }} fullWidth>
            <Controller
              name='complete'
              control={control}
              render={({ field }) => (
                <CodeEditor value={field.value} onChange={field.onChange} />
              )}
            />
          </FormControl>
        )}
      </Box>
    </>
  );
}
