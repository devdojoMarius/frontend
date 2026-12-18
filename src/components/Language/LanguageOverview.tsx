import {
  Alert,
  Box,
  Button,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useQuery } from '@apollo/client';
import { useTranslation } from 'react-i18next';
import { useState, useMemo } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import {
  LANGUAGES_QUERY,
  LanguagesQueryData,
} from './LanguageOverview.graphql';
import {
  ALL_COMPILERS_QUERY,
  AllCompilersQueryData,
} from '../Compiler/CompilerOverview.graphql';
import BreadcrumbsNav from '../Navigation/BreadcrumbsNav';
import LanguageList from './LanguageList';
import { useNavigate } from 'react-router-dom';

export default function LanguageOverview(): React.ReactNode {
  const { t } = useTranslation(undefined, {
    keyPrefix: 'admin.programmingLanguage',
  });

  const navigate = useNavigate();

  const { data, loading, error } =
    useQuery<LanguagesQueryData>(LANGUAGES_QUERY);

  const { data: compilerData } =
    useQuery<AllCompilersQueryData>(ALL_COMPILERS_QUERY);

  const [searchTerm, setSearchTerm] = useState('');

  const filteredLanguages = useMemo(() => {
    const q = searchTerm.toLowerCase().trim();

    if (!data?.languages) return [];

    return data.languages
      .filter(
        ({ languageName, description }) =>
          !q ||
          languageName.toLowerCase().includes(q) ||
          description.toLowerCase().includes(q),
      )
      .sort((a, b) => Number(b.active) - Number(a.active));
  }, [data?.languages, searchTerm]);

  const languagesWithoutCompiler = useMemo(() => {
    if (!data?.languages || !compilerData?.compilers) return [];

    const languagesWithCompiler = new Set(
      compilerData.compilers.map((c) => c.language.languageName),
    );

    return data.languages.filter(
      (lang) => lang.active && !languagesWithCompiler.has(lang.languageName),
    );
  }, [data?.languages, compilerData?.compilers]);

  return (
    <>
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
            {
              label: t('title'),
              href: '/p',
            },
          ]}
        />
        <Typography variant='h1'>{t('title')}</Typography>
        {/* Show warning if there are active languages without a compiler */}
        {languagesWithoutCompiler.length > 0 && (
          <Alert severity='warning'>
            {t('missingCompilerWarning', {
              languages: languagesWithoutCompiler
                .map((l) => l.languageName)
                .join(', '),
            })}
          </Alert>
        )}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 1,
          }}
        >
          {/* Row 1: Search + Create */}
          <Box
            sx={{
              display: 'flex',
              gap: 2,
              alignItems: 'center',
            }}
          >
            <TextField
              fullWidth
              size='small'
              placeholder={t('search')}
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
              }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position='start'>
                      <SearchIcon fontSize='small' />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <Button
              variant='contained'
              startIcon={<AddIcon />}
              onClick={() => {
                void navigate('/p/languages/-');
              }}
              sx={{ whiteSpace: 'nowrap' }}
            >
              {t('label.create', { keyPrefix: '' })}
            </Button>
          </Box>

          {/* Row 2: Reset */}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button
              size='small'
              color='inherit'
              onClick={() => {
                setSearchTerm('');
              }}
            >
              {t('resetFilter')}
            </Button>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          <LanguageList
            filteredLanguages={filteredLanguages}
            loading={loading}
            error={error}
            onEditClick={(language) => {
              void navigate(`/p/languages/-/${language.id}`);
            }}
          />
        </Box>
      </Stack>
    </>
  );
}
