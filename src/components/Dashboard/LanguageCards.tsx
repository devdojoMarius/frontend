import { ReactNode } from 'react';
import { useQuery, gql } from '@apollo/client';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Cookies from 'js-cookie';
import { Divider, Skeleton, Stack } from '@mui/material';

import CardsOverview from '../CardsOverview';
import { GraphQLErrorHandler } from '../GraphQLErrorHandler';
import {
  LANGUAGE_COOKIE_KEY,
  LANGUAGE_COOKIE_NAME,
} from '../Code/LanguageCookies';
import LanguageAvatar from '../Code/LanguageAvatar';

const LANGUAGES_QUERY = gql`
  query Languages($onlyActive: Boolean!) {
    languages(input: { onlyActive: $onlyActive }) {
      id
      languageName
      description
    }
  }
`;

interface Language {
  id: string;
  languageName: string;
  description: string;
}

interface LanguagesQueryData {
  languages: Language[];
}

export default function LanguageCardsFromApi(): ReactNode {
  const navigate = useNavigate();
  const { t } = useTranslation(undefined, { keyPrefix: 'dashboard' });

  const { data, loading, error } = useQuery<LanguagesQueryData>(
    LANGUAGES_QUERY,
    { variables: { onlyActive: true } },
  );

  if (error) return <GraphQLErrorHandler error={error} />;

  if (loading) {
    return (
      <Stack spacing={2}>
        <Skeleton variant='rounded' height={120} />
        <Skeleton variant='rounded' height={120} />
        <Skeleton variant='rounded' height={120} />
      </Stack>
    );
  }

  const languages = data?.languages ?? [];

  if (languages.length === 0) {
    return null;
  }

  const titles = languages.map((lang) => ({
    title: lang.languageName,
    description: (
      <>
        {lang.description}
        <Divider sx={{ my: 1 }} />
        {t('selectLanguage')}
      </>
    ),
    icon: (
      <LanguageAvatar
        avatar={false}
        languageName={lang.languageName.toLowerCase()}
      />
    ),
    path: lang.id,
    external: false,
  }));

  const handleNavigate = (path: string): void => {
    const lang = languages.find((l) => l.id === path);
    if (!lang) return;

    Cookies.set(LANGUAGE_COOKIE_KEY, lang.id, { expires: 7 });
    Cookies.set(LANGUAGE_COOKIE_NAME, lang.languageName);

    void navigate('/tasks');
  };

  return <CardsOverview titles={titles} navigate={handleNavigate} />;
}
