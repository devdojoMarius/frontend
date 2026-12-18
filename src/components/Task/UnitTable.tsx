import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Box,
  Chip,
  Divider,
  Stack,
  Typography,
} from '@mui/material';
import { ReactNode } from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import { useTranslation } from 'react-i18next';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { formatArguments } from '../Code/CodeUtils';
import { UnitTestCase, UnitTestResult } from './UnitTable.types';

interface UnitTableProps {
  tests: UnitTestCase[];
  results?: UnitTestResult[];
}

function ArgumentFlow({
  input,
  output,
}: {
  input: unknown[] | null;
  output: string;
}): ReactNode {
  return (
    <Stack
      direction='row'
      spacing={1}
      alignItems='center'
      flexWrap='wrap'
      sx={{ fontFamily: '"Fira Code", "JetBrains Mono", monospace' }}
    >
      {(input || ['']).map((arg, i) => (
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

      <Typography>{formatArguments(output)}</Typography>
    </Stack>
  );
}

export default function UnitTable({
  tests,
  results = [],
}: UnitTableProps): ReactNode {
  const { t } = useTranslation();
  const compilerError = results.find(
    (r) => (r.input === null || r.output === null) && r.errors.length > 0,
  );
  return (
    <Box sx={{ height: '100%', width: '100%', overflowY: 'auto' }}>
      {compilerError && (
        <Alert severity='error' sx={{ mb: 2 }}>
          <Typography fontWeight='bold'>
            {t('compilerError.title', 'Compilerfehler')}
          </Typography>

          {compilerError.errors.map((e, i) => (
            <Typography
              key={i}
              variant='body2'
              sx={{ whiteSpace: 'pre-wrap', fontFamily: 'monospace' }}
            >
              {e.message}
            </Typography>
          ))}
        </Alert>
      )}

      <Typography variant='h4'>{t('code.unitTests.title')}</Typography>
      <Stack spacing={2}>
        {tests.map((test, index) => {
          const result = results.find(
            (r) => JSON.stringify(r.input) === JSON.stringify(test.input),
          );

          const passed = result?.pass;
          const expectedIsError = test.output.type === 'THROWABLE';

          return (
            <Accordion key={index} disableGutters>
              {/* ===== SUMMARY ===== */}
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Stack
                  direction={{ xs: 'column', lg: 'row' }} // <1000px column, >=1000px row
                  justifyContent={{ lg: 'space-between' }}
                  alignItems={{ xs: 'flex-start', lg: 'center' }}
                  spacing={1}
                  width='100%'
                >
                  {/* LEFT: ArgumentFlow */}
                  <Box sx={{ minWidth: 0 }}>
                    <ArgumentFlow
                      input={test.input}
                      output={test.output.value}
                    />
                  </Box>

                  {/* RIGHT: Status Chips */}
                  <Stack
                    direction='row'
                    spacing={1}
                    flexWrap='wrap'
                    sx={{
                      alignSelf: { xs: 'flex-start', lg: 'center' },
                    }}
                  >
                    {expectedIsError ? (
                      <Chip
                        size='small'
                        icon={<ErrorIcon />}
                        label={t('unitTest.expectedError')}
                        color='warning'
                        variant='outlined'
                      />
                    ) : (
                      <Chip
                        size='small'
                        icon={<CheckCircleIcon />}
                        label={t('unitTest.expectedValue')}
                        color='primary'
                        variant='outlined'
                      />
                    )}

                    {passed === true && (
                      <Chip
                        size='small'
                        icon={<CheckCircleIcon />}
                        label={t('unitTest.pass')}
                        color='success'
                      />
                    )}
                    {passed === false && (
                      <Chip
                        size='small'
                        icon={<ErrorIcon />}
                        label={t('unitTest.fail')}
                        color='error'
                      />
                    )}
                    {passed === undefined && (
                      <Chip
                        size='small'
                        icon={<HourglassEmptyIcon />}
                        label={t('unitTest.idle')}
                        variant='outlined'
                      />
                    )}
                  </Stack>
                </Stack>
              </AccordionSummary>

              {/* ===== DETAILS ===== */}
              <AccordionDetails>
                {!result && (
                  <Typography variant='body2' color='text.secondary'>
                    {t('unitTest.noResult')}
                  </Typography>
                )}

                {!!result && (
                  <Stack spacing={2}>
                    {/* Actual output */}
                    <Box>
                      <Typography fontWeight='bold'>
                        {t('unitTest.actualOutput')}
                      </Typography>
                      <ArgumentFlow
                        input={result.input}
                        output={result.output}
                      />
                    </Box>

                    <Typography variant='body2'>
                      <strong>{t('unitTest.compileTime')}</strong>{' '}
                      {t('unitTest.ms', { ms: result.compileTimeMs })}
                    </Typography>

                    <Typography variant='body2'>
                      <strong>{t('unitTest.runTime')}</strong>{' '}
                      {t('unitTest.ms', { ms: result.runTimeMs })}
                    </Typography>

                    {/* Logs */}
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

                    {/* Errors */}
                    {!expectedIsError && result.errors.length > 0 && (
                      <>
                        <Divider />
                        <Typography fontWeight='bold' color='error'>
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
              </AccordionDetails>
            </Accordion>
          );
        })}
      </Stack>
    </Box>
  );
}
