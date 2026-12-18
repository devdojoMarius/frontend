import { ReactNode } from 'react';
import { ApolloError } from '@apollo/client';
import { Alert } from '@mui/material';
import { useTranslation } from 'react-i18next';

interface GraphQLErrorHandlerProps {
  error: ApolloError;
  onNotFound?: ReactNode;
  onUnauthorized?: ReactNode;
  onForbidden?: ReactNode;
  fallback?: ReactNode;
}

export function GraphQLErrorHandler({
  error,
  onNotFound,
  onUnauthorized,
  onForbidden,
  fallback,
}: GraphQLErrorHandlerProps): ReactNode {
  const { t } = useTranslation();
  const graphQLErrors = error.graphQLErrors;

  for (const err of graphQLErrors) {
    const classification = err.extensions?.classification;

    switch (classification) {
      case 'NOT_FOUND':
        return onNotFound ?? fallback;
      case 'UNAUTHORIZED':
        return onUnauthorized ?? fallback;
      case 'FORBIDDEN':
        return onForbidden ?? fallback;
    }
  }

  return fallback ?? <Alert severity='error'>{t('api.error')}</Alert>;
}
