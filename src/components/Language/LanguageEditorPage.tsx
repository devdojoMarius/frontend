import { ReactNode, useMemo } from 'react';
import { Stack, Typography } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import { useTranslation } from 'react-i18next';
import BreadcrumbsNav from '../Navigation/BreadcrumbsNav';
import {
  LANGUAGES_QUERY,
  UPDATE_LANGUAGE_MUTATION,
  CREATE_LANGUAGE_MUTATION,
  LanguagesQueryData,
  UpdateLanguageVariables,
  CreateLanguageVariables,
  CreateLanguageData,
} from './LanguageOverview.graphql';
import LanguageEditorForm, { LanguageFormValues } from './LanguageEditorForm';
import BoxLoader from '../BoxLoader';
import { SnackbarBox, useSnackbar } from '../Snackbar';

export default function LanguageEditorPage(): ReactNode {
  const { languageId } = useParams<{ languageId: string }>();
  const navigate = useNavigate();
  const isEditMode = Boolean(languageId);
  const { addSnackbar } = useSnackbar();

  const { t } = useTranslation(undefined, {
    keyPrefix: 'admin.programmingLanguage',
  });

  const { data, loading } = useQuery<LanguagesQueryData>(LANGUAGES_QUERY);

  const [createLanguage] = useMutation<
    CreateLanguageData,
    CreateLanguageVariables
  >(CREATE_LANGUAGE_MUTATION, {
    update(cache, { data }) {
      if (!data?.createLanguage) return;

      const existingData = cache.readQuery<LanguagesQueryData>({
        query: LANGUAGES_QUERY,
      });

      if (existingData) {
        cache.writeQuery<LanguagesQueryData>({
          query: LANGUAGES_QUERY,
          data: {
            languages: [...existingData.languages, data.createLanguage],
          },
        });
      }
    },
  });

  const [updateLanguage] = useMutation<unknown, UpdateLanguageVariables>(
    UPDATE_LANGUAGE_MUTATION,
  );

  const language = data?.languages.find((l) => l.id === languageId);

  const handleUpdate = async (values: LanguageFormValues): Promise<void> => {
    if (!languageId) return;
    await updateLanguage({
      variables: { id: languageId, ...values },
    });
    addSnackbar(
      <SnackbarBox severity='success'>
        {t('snackbar.updateSuccess', { name: values.name })}
      </SnackbarBox>,
    );
  };

  const handleCreate = async (values: LanguageFormValues): Promise<void> => {
    const result = await createLanguage({ variables: values });
    const createdLanguage = result.data?.createLanguage;
    if (!createdLanguage) return;

    addSnackbar(
      <SnackbarBox severity='success'>
        {t('snackbar.createSuccess', { name: createdLanguage.languageName })}
      </SnackbarBox>,
    );
    void navigate(`/p/languages/-/${createdLanguage.id}`);
  };

  const handleSubmit = async (values: LanguageFormValues): Promise<void> => {
    try {
      if (isEditMode) {
        await handleUpdate(values);
      } else {
        await handleCreate(values);
      }
    } catch {
      addSnackbar(
        <SnackbarBox severity='error'>
          {isEditMode
            ? t('snackbar.updateError', { name: values.name })
            : t('snackbar.createError', { name: values.name })}
        </SnackbarBox>,
      );
    }
  };

  const defaultValues = useMemo(
    () => ({
      name: language?.languageName ?? '',
      description: language?.description ?? '',
      active: language?.active ?? false,
    }),
    [language],
  );

  if (loading && isEditMode) return <BoxLoader />;

  return (
    <Stack spacing={3}>
      <BreadcrumbsNav
        items={[
          {
            label: t('dashboardPage.title', { keyPrefix: '' }),
            href: '/dashboard',
          },
          {
            label: t('admin.overview.title', { keyPrefix: '' }),
            href: '/p',
          },
          { label: t('title'), href: '/p/languages' },
          {
            label: isEditMode
              ? t('dialog.edit.title')
              : t('dialog.create.title'),
            href: '#',
          },
        ]}
      />

      <Typography variant='h1'>
        {isEditMode ? t('dialog.edit.title') : t('dialog.create.title')}
      </Typography>

      <LanguageEditorForm
        defaultValues={defaultValues}
        onSubmit={handleSubmit}
      />
    </Stack>
  );
}
