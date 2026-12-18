import { Box, Chip, Stack, Typography, useTheme } from '@mui/material';
import { ReactNode } from 'react';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { formatArguments } from './CodeUtils';
import { useTranslation } from 'react-i18next';

interface CodeErrorEntryProps {
  input: unknown[];
  type: string;
  message: string;
}

interface CodeErrorProps {
  errors?: CodeErrorEntryProps[];
}

export default function CodeError({ errors }: CodeErrorProps): ReactNode {
  const { t } = useTranslation(undefined, { keyPrefix: 'code.errorLog' });
  const logEmpty = errors?.length === 0;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      <Typography variant='h5' gutterBottom>
        {t('title')}
      </Typography>
      {logEmpty && t('noErrors')}
      {!logEmpty &&
        errors?.map(({ input, type, message }) => {
          return <CodeErrorEntry input={input} type={type} message={message} />;
        })}
    </Box>
  );
}

function CodeErrorEntry({
  input,
  type,
  message,
}: CodeErrorEntryProps): React.ReactNode {
  const theme = useTheme();
  const hasInput = input.length > 0;

  return (
    <Box
      sx={{
        borderBottom: `1px solid ${theme.palette.divider}`,
        px: 2,
        py: 1,
        fontFamily: '"Fira Code", "JetBrains Mono", monospace',
      }}
    >
      <Stack direction='row' spacing={1} alignItems='center' flexWrap='wrap'>
        {hasInput && (
          <>
            <Typography>[</Typography>
            {input.map((arg, i) => (
              <Chip
                key={i}
                label={formatArguments(arg)}
                size='small'
                variant='outlined'
                sx={{ fontFamily: 'inherit' }}
              />
            ))}
            <Typography>]</Typography>
            <ArrowForwardIcon
              fontSize='small'
              sx={{ mx: 1, color: 'text.secondary' }}
            />
          </>
        )}

        <Typography sx={{ fontWeight: 'bold', color: 'error.main' }}>
          {type}
        </Typography>

        <Typography sx={{ color: 'text.secondary' }}>{message}</Typography>
      </Stack>
    </Box>
  );
}
