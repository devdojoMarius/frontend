import React, { useEffect, useState } from 'react';
import {
  Box,
  Tabs,
  Tab,
  Typography,
  Fade,
  Stack,
  Skeleton,
  Paper,
} from '@mui/material';
import { useQuery, gql } from '@apollo/client';
import { useTranslation } from 'react-i18next';
import { GraphQLErrorHandler } from '../GraphQLErrorHandler';
import Cookies from 'js-cookie';
import LanguageAvatar from './LanguageAvatar';
import { LANGUAGE_COOKIE_KEY, LANGUAGE_COOKIE_NAME } from './LanguageCookies';

const LANGUAGES_QUERY = gql`
  query Languages($onlyActive: Boolean!) {
    languages(input: { onlyActive: $onlyActive }) {
      id
      languageName
    }
  }
`;

interface Language {
  id: string;
  languageName: string;
}

interface LanguagesQueryData {
  languages: Language[];
}

export interface LanguagesVariables {
  onlyActive: boolean;
}

export interface LanguageTabsProps {
  contentMap: (params: { id: string; value: string }) => React.ReactNode;
}

export default function LanguageTabs({
  contentMap,
}: LanguageTabsProps): React.ReactElement {
  const { t } = useTranslation(undefined, { keyPrefix: 'codeLangauge' });
  const [value, setValue] = useState(0);

  const { data, loading, error } = useQuery<LanguagesQueryData>(
    LANGUAGES_QUERY,
    { variables: { onlyActive: true } },
  );

  useEffect(() => {
    if (data?.languages) {
      const savedLangId = Cookies.get(LANGUAGE_COOKIE_KEY);
      if (!savedLangId) return;

      const index = data.languages.findIndex((lang) => lang.id === savedLangId);
      if (index !== -1) setValue(index);
    }
  }, [data]);

  if (error) return <GraphQLErrorHandler error={error} />;

  if (loading) {
    return (
      <Stack data-testId={'loader'} spacing={2} sx={{ width: '100%' }}>
        {/* Skeleton Tabs */}
        <Stack direction='row' spacing={1}>
          <Skeleton
            variant='rounded'
            width={120}
            height={40}
            sx={{ borderRadius: 2 }}
          />
          <Skeleton
            variant='rounded'
            width={100}
            height={40}
            sx={{ borderRadius: 2 }}
          />
          <Skeleton
            variant='rounded'
            width={140}
            height={40}
            sx={{ borderRadius: 2 }}
          />
        </Stack>

        {/* Skeleton Content Box */}
        <Paper
          elevation={0}
          sx={{
            p: 2,
            borderRadius: 3,
            bgcolor: 'action.hover',
            minHeight: 200,
          }}
        >
          <Skeleton variant='text' width='60%' height={32} />
          <Skeleton variant='text' width='80%' height={28} />
          <Skeleton variant='text' width='40%' height={28} />
        </Paper>
      </Stack>
    );
  }

  const languages = data?.languages ?? [];
  if (languages.length === 0) {
    return <Typography>{t('noLanguages')}</Typography>;
  }

  const language = languages[value];

  const handleChange = (_: React.SyntheticEvent, newValue: number): void => {
    const newLanguage = languages[newValue];
    setValue(newValue);

    Cookies.set(LANGUAGE_COOKIE_KEY, newLanguage.id, { expires: 7 });
    Cookies.set(LANGUAGE_COOKIE_NAME, newLanguage.languageName);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Tabs
          value={value}
          scrollButtons
          onChange={handleChange}
          aria-label='visible arrows tabs example'
          sx={{ mb: 2 }}
        >
          {languages.map((lang) => (
            <Tab
              key={lang.id}
              label={
                <Box
                  sx={(theme) => ({
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    color: theme.palette.primary.main,
                  })}
                >
                  <LanguageAvatar
                    avatar={false}
                    languageName={lang.languageName.toLowerCase()}
                  />

                  {lang.languageName}
                </Box>
              }
            />
          ))}
        </Tabs>
      </Box>

      <Fade in timeout={300} key={language.id}>
        <Box>
          {contentMap({ id: language.id, value: language.languageName })}
        </Box>
      </Fade>
    </Box>
  );
}
