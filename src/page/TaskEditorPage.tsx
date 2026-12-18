// TaskEditorPage.tsx

import { ReactNode, useEffect, useMemo, useRef } from 'react';
import { Alert, Box, Button, Divider, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Resolver, SubmitHandler, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { TaskDifficulty, UserRole } from '../types';
import { useUser } from '../context/useUser';
import { useMutation, useQuery } from '@apollo/client';
import { createTaskSchema } from '../components/TaskEditor/TaskEditor.schema';
import {
  CREATE_TASK,
  GET_TASK,
  UPDATE_TASK,
  GetTaskQueryData,
} from '../components/TaskEditor/TaskEditor.grapql';
import { GET_TASKS } from '../components/TaskEditor/TaskManagementOverview.graphql';
import { FormDataTaskEditorType } from '../types/FormDataTaskEditorType';
import TaskEditorGeneral from '../components/TaskEditor/TaskEditorGeneral';
import TestSection from '../components/TaskEditor/UnitTestSection';
import TaskEditorImplementation from '../components/TaskEditor/TaskEditorImplementation';
import { SnackbarBox } from '../components/Snackbar/SnackbarBox';
import { useSnackbar } from '../components/Snackbar/useSnackbar';
import BoxLoader from '../components/BoxLoader';
import { GraphQLErrorHandler } from '../components/GraphQLErrorHandler';
import { useTaskCompile } from '../components/Task/hooks/useTaskCompile';
import UnitTable from '../components/Task/UnitTable';
import BreadcrumbsNav from '../components/Navigation/BreadcrumbsNav';

function smartParse(value: unknown): unknown {
  if (typeof value !== 'string') return value;

  const trimmed = value.trim();

  if (!trimmed.length) return trimmed;

  try {
    return JSON.parse(trimmed);
  } catch {
    // ignore
  }

  if (trimmed.includes(',') && !trimmed.startsWith('[')) {
    return trimmed.split(',').map((v) => smartParse(v));
  }

  if (trimmed === 'true') return true;
  if (trimmed === 'false') return false;

  if (!isNaN(Number(trimmed))) {
    return Number(trimmed);
  }

  return trimmed;
}
export default function TaskEditorPage(): ReactNode {
  const { t } = useTranslation();
  const { hasRole } = useUser();
  const compile = useTaskCompile();
  const location = useLocation();
  const { taskId } = useParams<{ taskId: string }>();
  const queryParams = new URLSearchParams(location.search);
  const languageId = queryParams.get('languageId');
  const { addSnackbar } = useSnackbar();
  const navigate = useNavigate();
  const isNew = !taskId;

  const { data, loading, error } = useQuery<GetTaskQueryData>(GET_TASK, {
    variables: { input: { taskId } },
    skip: !taskId,
  });

  const [createTask] = useMutation(CREATE_TASK, {
    refetchQueries: [{ query: GET_TASKS, variables: { languageId } }],
  });

  const [updateTask] = useMutation(UPDATE_TASK, {
    refetchQueries: [{ query: GET_TASKS, variables: { languageId } }],
  });

  const defaultValues: FormDataTaskEditorType = useMemo(() => {
    const task = data?.task;
    if (task) {
      return {
        title: task.name,
        description: task.description,
        difficulty: task.difficulty,
        template: task.template,
        complete: task.complete,
        tags: task.tags,
        unitTests: task.unitTests as FormDataTaskEditorType['unitTests'],
        active: task.active,
      };
    }

    return {
      title: '',
      description: '',
      difficulty: TaskDifficulty.EASY,
      tags: [],
      template: '//template',
      complete: '//exampleSolution',
      unitTests: [
        {
          input: [{ type: 'INPUT' as const, value: '' }],
          output: { type: 'OUTPUT' as const, value: '' },
        },
      ],
      active: false,
    };
  }, [data]);

  const schema = createTaskSchema(
    t as (key: string, options?: unknown) => string,
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    control,
    watch,
    reset,
    setValue,
  } = useForm<FormDataTaskEditorType>({
    resolver: zodResolver(schema) as Resolver<FormDataTaskEditorType>,
    defaultValues,
  });

  const watchedTemplate = useWatch({ control, name: 'template' });
  const watchedUnitTests = useWatch({ control, name: 'unitTests' });

  const didInitRef = useRef(false);

  useEffect(() => {
    if (data?.task) reset(defaultValues);
  }, [data, reset, defaultValues]);

  useEffect(() => {
    if (!didInitRef.current) {
      didInitRef.current = true;
      return;
    }

    compile.reset();
  }, [watchedTemplate, watchedUnitTests]);

  const allTestsPassed =
    compile.response?.results.length &&
    compile.response.results.every((r) => r.pass);

  const onSubmit: SubmitHandler<FormDataTaskEditorType> = async (
    data: FormDataTaskEditorType,
  ) => {
    const formatUnitTests = data.unitTests.map((test) => ({
      input: test.input.map((iVal) => ({
        type: iVal.type as string,
        value: smartParse(iVal.value),
      })),
      output: {
        type: test.output.type,
        value:
          test.output.type === 'OUTPUT'
            ? smartParse(test.output.value)
            : test.output.value,
        ...(test.output.type === 'THROWABLE' && {
          variant: test.output.variant,
        }),
      },
    }));

    const variables = {
      input: {
        ...(isNew ? { languageId } : { taskId }),
        name: data.title,
        description: data.description,
        difficulty: data.difficulty,
        template: data.template,
        complete: data.complete,
        unitTests: formatUnitTests,
        active: data.active,
        tags: data.tags,
      },
    };

    const mutation = isNew ? createTask : updateTask;

    try {
      const response = await mutation({ variables });

      addSnackbar(
        <SnackbarBox severity='success'>
          {isNew
            ? t('tasksPage.createdSuccessful')
            : t('tasksPage.editedSuccessful')}
        </SnackbarBox>,
      );

      if (isNew && response.data) {
        void navigate(`/p/tasks`);
      }
    } catch {
      addSnackbar(
        <SnackbarBox severity='error'>
          {isNew
            ? t('tasksPage.errorTaskCreate')
            : t('tasksPage.errorTaskEdit')}
        </SnackbarBox>,
      );
    }
  };

  if (!languageId && !taskId)
    return <Typography>{t('taskPageCreate.cannotCreate')}</Typography>;
  if (loading) return <BoxLoader />;
  if (error) return <GraphQLErrorHandler error={error} />;

  const breadcrumbItems = [
    {
      label: t('dashboardPage.title'),
      href: '/dashboard',
    },
    {
      label: t('management.overview.tasks.title'),
      href: '/p/tasks',
    },
    {
      label: isNew
        ? t('taskPageCreate.createTask')
        : t('taskPageCreate.editTask'),
    },
  ];

  if (hasRole([UserRole.ADMIN])) {
    breadcrumbItems.splice(1, 0, {
      label: t('admin.overview.title'),
      href: '/p',
    });
  } else if (hasRole([UserRole.PROFESSOR])) {
    breadcrumbItems.splice(1, 0, {
      label: t('professor.overview.title'),
      href: '/p',
    });
  }

  return (
    <Stack spacing={3}>
      <BreadcrumbsNav items={breadcrumbItems} />
      <Typography variant='h1'>
        {isNew ? t('taskPageCreate.createTask') : t('taskPageCreate.editTask')}
      </Typography>

      <Box
        component='form'
        onSubmit={(e) => {
          void handleSubmit(onSubmit)(e);
        }}
        sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}
      >
        <TaskEditorGeneral
          control={control}
          register={register}
          errors={errors}
          getDescriptions={data?.task.description ?? ''}
        />

        <Divider />

        <TaskEditorImplementation
          control={control}
          defaultValues={defaultValues}
        />

        <Divider />

        <TestSection
          control={control}
          register={register}
          errors={errors}
          watch={watch}
          setValue={setValue}
        />

        {compile.response && (
          <>
            {!allTestsPassed && (
              <Alert severity='error'>
                {t('taskPageCreate.allTestsFailed')}
              </Alert>
            )}

            {allTestsPassed && (
              <Alert severity='success'>
                {t('taskPageCreate.allTestsPassed')}
              </Alert>
            )}

            <UnitTable
              tests={watch('unitTests').map((ut) => ({
                input: ut.input.map((i) => smartParse(i.value)),
                output: {
                  type: ut.output.type,
                  value:
                    ut.output.type === 'OUTPUT'
                      ? smartParse(ut.output.value)
                      : ut.output.value,
                  ...(ut.output.type === 'THROWABLE' && {
                    variant: ut.output.variant,
                  }),
                },
              }))}
              results={compile.response.results}
            />
          </>
        )}

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
          <Button
            variant='outlined'
            sx={{ minWidth: 140 }}
            disabled={isSubmitting}
            onClick={() => {
              const parsedTests = watch('unitTests').map((test) => ({
                input: test.input.map((iVal) => ({
                  type: iVal.type,
                  value: smartParse(iVal.value),
                })),
                output: {
                  type: test.output.type,
                  value:
                    test.output.type === 'OUTPUT'
                      ? smartParse(test.output.value)
                      : test.output.value,
                  ...(test.output.type === 'THROWABLE' && {
                    variant: test.output.variant,
                  }),
                },
              }));

              void compile.compile({
                code: watch('complete'),
                unitTests: parsedTests,
                languageId: languageId ?? undefined,
              });
            }}
          >
            {t('taskPageCreate.compile')}
          </Button>

          <Button
            variant='contained'
            type='submit'
            sx={{ minWidth: 140 }}
            disabled={
              isSubmitting ||
              compile.compiling ||
              !compile.response ||
              !allTestsPassed
            }
          >
            {t(isNew ? 'label.create' : 'label.save')}
          </Button>
        </Box>
      </Box>
    </Stack>
  );
}
