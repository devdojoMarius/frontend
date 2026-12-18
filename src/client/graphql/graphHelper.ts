import { ApolloError } from '@apollo/client';

export const GRAPHQL_ERROR_CLASSIFICATION = {
  NOT_FOUND: 'NOT_FOUND',
  FORBIDDEN: 'FORBIDDEN',
  UNAUTHORIZED: 'UNAUTHORIZED',
} as const;

export type GraphQlErrorClassification =
  (typeof GRAPHQL_ERROR_CLASSIFICATION)[keyof typeof GRAPHQL_ERROR_CLASSIFICATION];

export function hasGraphQlClassification(
  error: ApolloError | undefined,
  classification: GraphQlErrorClassification,
): boolean {
  if (!error) return false;

  return error.graphQLErrors.some(
    (e) => e.extensions?.classification === classification,
  );
}
