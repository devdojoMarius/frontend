import {
  Box,
  List,
  ListItemButton,
  ButtonBase,
  Typography,
  Tooltip,
} from '@mui/material';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Language } from './LanguageOverview.graphql';
import BoxLoader from '../BoxLoader';

const LANGUAGE_GRID_COLUMNS = '120px 1fr';

interface LanguageListProps {
  filteredLanguages: Language[];
  loading: boolean;
  error?: unknown;
  onEditClick: (language: Language) => void;
}

export default function LanguageList({
  filteredLanguages,
  loading,
  error,
  onEditClick,
}: LanguageListProps): ReactNode {
  const { t } = useTranslation(undefined, {
    keyPrefix: 'admin.programmingLanguage.table',
  });

  if (loading) return <BoxLoader />;

  if (error) {
    return <Typography color='error'>{t('error.loadingLanguages')}</Typography>;
  }

  if (filteredLanguages.length === 0) {
    return <Typography color='text.secondary'>{t('noLanguages')}</Typography>;
  }

  return (
    <>
      {/* Header */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: LANGUAGE_GRID_COLUMNS,
          px: 2,
          py: 1,
          borderBottom: 1,
          borderColor: 'divider',
          gap: 2,
        }}
      >
        <Typography variant='subtitle2' color='text.secondary'>
          {t('status')}
        </Typography>

        <Typography variant='subtitle2' color='text.secondary'>
          {t('name')}
        </Typography>
      </Box>

      <List disablePadding>
        {filteredLanguages.map((language) => (
          <ButtonBase
            key={language.id}
            sx={{
              width: '100%',
              display: 'block',
              textAlign: 'inherit',
            }}
            focusRipple
            onClick={() => {
              onEditClick(language);
            }}
          >
            <ListItemButton
              dense
              divider
              sx={{
                display: 'grid',
                gridTemplateColumns: LANGUAGE_GRID_COLUMNS,
                px: 2,
                py: 0.75,
                gap: 2,
                alignItems: 'center',
                opacity: language.active ? 1 : 0.65,
                '&:hover': {
                  backgroundColor: 'action.hover',
                },
                '&:focus-visible': {
                  outline: '2px solid',
                  outlineColor: 'primary.main',
                },
              }}
            >
              {/* Status */}
              <Tooltip title={language.active ? t('active') : t('inactive')}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.75,
                  }}
                >
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      backgroundColor: language.active ? '#2e7d32' : '#bdbdbd',
                      flexShrink: 0,
                    }}
                  />
                  <Typography
                    variant='body2'
                    color={language.active ? 'text.primary' : 'text.disabled'}
                    sx={{ fontWeight: 500 }}
                  >
                    {language.active ? t('active') : t('inactive')}
                  </Typography>
                </Box>
              </Tooltip>

              {/* Name */}
              <Box>
                <Typography variant='body2' fontWeight={700}>
                  {language.languageName}
                </Typography>
              </Box>
            </ListItemButton>
          </ButtonBase>
        ))}
      </List>
    </>
  );
}
