import { ReactNode } from 'react';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  Chip,
  Divider,
  Stack,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useTranslation } from 'react-i18next';
import { formatArguments } from './CodeUtils';

interface UnitTestResult {
  input: unknown[];
  output: unknown;
  logs: string[];
  errors: { type: string; message: string }[];
  compileTimeMs: number;
  runTimeMs: number;
  pass: boolean;
}

interface TaskUnitTest {
  input: TestArgument[];
  output: TestArgument;
}

interface TestArgument {
  type: string;
  variant?: string | null;
  value: unknown;
}

interface UnitTableProps {
  tests: TaskUnitTest[];
  results?: UnitTestResult[];
}

export default function UnitTable({
  tests,
  results = [],
}: UnitTableProps): ReactNode {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        height: '100%',
        width: '100%',
        overflowY: 'auto',
      }}
    >
      {tests.map((test, index) => {
        const result = results.find(
          (r) => JSON.stringify(r.input) === JSON.stringify(test.input),
        );

        const passed = result?.pass;
        const expectedIsError = test.output.type === 'THROWABLE';

        return (
          <Accordion key={index}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  flexWrap: 'wrap',
                  fontFamily: '"Fira Code", "JetBrains Mono", monospace',
                  fontSize: '0.875rem',
                }}
              >
                <Typography sx={{ color: 'text.secondary' }}>
                  [{test.input.map(formatArguments).join(', ')}]
                </Typography>

                <ArrowForwardIcon
                  fontSize='small'
                  sx={{ color: 'text.disabled' }}
                />

                <Typography sx={{ fontWeight: 500 }}>
                  {formatArguments(test.output.value)}
                </Typography>

                {expectedIsError ? (
                  <Chip
                    size='small'
                    icon={<ErrorIcon color='warning' />}
                    label={t('unitTest.expectedError')}
                    color='warning'
                    variant='outlined'
                  />
                ) : (
                  <Chip
                    size='small'
                    icon={<CheckCircleIcon color='primary' />}
                    label={t('unitTest.expectedValue')}
                    color='primary'
                    variant='outlined'
                  />
                )}

                {passed === true && (
                  <Chip
                    icon={<CheckCircleIcon color='success' />}
                    label={t('unitTest.pass')}
                    color='success'
                    size='small'
                  />
                )}
                {passed === false && (
                  <Chip
                    icon={<ErrorIcon color='error' />}
                    label={t('unitTest.fail')}
                    color='error'
                    size='small'
                  />
                )}
                {passed === undefined && (
                  <Chip
                    icon={<HourglassEmptyIcon />}
                    label={t('unitTest.idle')}
                    variant='outlined'
                    size='small'
                  />
                )}
              </Box>
            </AccordionSummary>
            <AccordionDetails>
              {!!result && (
                <Stack spacing={1}>
                  <Typography>
                    <strong>{t('unitTest.actualOutput')}</strong>{' '}
                    {formatArguments(result.output)}
                  </Typography>

                  <Typography>
                    <strong>{t('unitTest.compileTime')}</strong>{' '}
                    {t('unitTest.ms', { ms: result.compileTimeMs })}
                  </Typography>
                  <Typography>
                    <strong>{t('unitTest.runTime')}</strong>{' '}
                    {t('unitTest.ms', { ms: result.runTimeMs })}
                  </Typography>

                  {result.logs.some((l) => l.trim()) && (
                    <>
                      <Divider />
                      <Typography fontWeight='bold'>
                        {t('unitTest.logs')}
                      </Typography>
                      {result.logs.map((log, i) => (
                        <Typography
                          key={i}
                          variant='body2'
                          sx={{
                            fontFamily: 'monospace',
                            whiteSpace: 'pre-wrap',
                          }}
                        >
                          {log}
                        </Typography>
                      ))}
                    </>
                  )}

                  {!expectedIsError && result.errors.length > 0 && (
                    <>
                      <Divider />
                      <Typography color='error' fontWeight='bold'>
                        {t('unitTest.errors')}
                      </Typography>
                      {result.errors.map((err, i) => (
                        <Typography key={i} color='error' variant='body2'>
                          <strong>{err.type}:</strong> {err.message}
                        </Typography>
                      ))}
                    </>
                  )}
                </Stack>
              )}
              {!result && (
                <Typography variant='body2' color='text.secondary'>
                  {t('unitTest.noResult')}
                </Typography>
              )}
            </AccordionDetails>
          </Accordion>
        );
      })}
    </Box>
  );
}
