import { Box, Chip, Stack, Typography, useTheme } from '@mui/material';
import { ReactNode } from 'react';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { formatArguments } from './CodeUtils';
import { useTranslation } from 'react-i18next';

interface CodeLogEntryProps {
  input: unknown[];
  entry: string;
}

interface CodeLogProps {
  logs?: CodeLogEntryProps[];
}

export default function CodeLog({ logs }: CodeLogProps): ReactNode {
  const { t } = useTranslation(undefined, { keyPrefix: 'code.systemLog' });
  const logEmpty = logs?.length === 0;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      <Typography variant='h5' gutterBottom>
        {t('title')}
      </Typography>
      {logEmpty && t('noLogs')}
      {!logEmpty &&
        logs?.map((log) => {
          return <CodeLogEntry input={log.input} entry={log.entry} />;
        })}
    </Box>
  );
}

function CodeLogEntry({ input, entry }: CodeLogEntryProps): React.ReactNode {
  const theme = useTheme();

  return (
    <Box
      sx={{
        borderBottom: `1px solid ${theme.palette.divider}`,
        px: 2,
        py: 1,
      }}
    >
      <Stack
        direction='row'
        spacing={1}
        alignItems='center'
        flexWrap='wrap'
        sx={{ fontFamily: '"Fira Code", "JetBrains Mono", monospace' }}
      >
        {input.map((arg, i) => (
          <Chip
            key={i}
            label={formatArguments(arg)}
            size='small'
            variant='outlined'
            sx={{ fontFamily: 'inherit' }}
          />
        ))}

        <ArrowForwardIcon
          fontSize='small'
          sx={{ mx: 1, color: 'text.secondary' }}
        />

        <Typography>{formatArguments(entry)}</Typography>
      </Stack>
    </Box>
  );
}
