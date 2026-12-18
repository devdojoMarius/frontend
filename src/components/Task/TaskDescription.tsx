import { useTranslation } from 'react-i18next';
import { useUser } from '../../context/useUser';
import { Box, Button, Divider, Stack, Typography } from '@mui/material';
import { UserRole } from '../../types';
import { Link } from 'react-router-dom';
import '@mdxeditor/editor/style.css';
import MarkdownEditor from '../MarkdownEditor';

interface TaskDescriptionProps {
  name: string;
  description: string;
  language: string;
  taskId: string;
  languageId: string;
}

export function TaskDescription({
  name,
  description,
  language,
  taskId,
  languageId,
}: TaskDescriptionProps): React.ReactNode {
  const { t } = useTranslation(undefined, { keyPrefix: 'code' });
  const { hasRole } = useUser();

  return (
    <Stack spacing={2}>
      {/* ===== Header ===== */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: 2,
        }}
      >
        <Box>
          <Typography variant='h1'>{name}</Typography>
          <Typography variant='subtitle1' color='text.secondary'>
            {language}
          </Typography>
        </Box>

        {hasRole([UserRole.ADMIN, UserRole.PROFESSOR]) && (
          <Link
            to={{
              pathname: `/p/tasks/-/${taskId}`,
              search: `?languageId=${encodeURIComponent(languageId)}`,
            }}
          >
            <Button variant='text'>{t('edit')}</Button>
          </Link>
        )}
      </Box>

      <Divider />

      {/* ===== Description ===== */}
      <MarkdownEditor description={description} readonly />
    </Stack>
  );
}
