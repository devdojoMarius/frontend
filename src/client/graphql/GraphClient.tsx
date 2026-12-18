import {
  ApolloClient,
  HttpLink,
  HttpOptions,
  InMemoryCache,
} from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import { authStore } from '../../context/authStore';
import { onError } from '@apollo/client/link/error';
import { fromPromise } from '@apollo/client';
import { refreshToken } from '../rest/restClient';

/**
 * The GraphQL endpoint URL loaded from environment variables.
 *
 * This should be set via `VITE_GRAPHQL_URL` in your `.env` file.
 *
 * Example:
 * ```env
 * VITE_GRAPHQL_URL=https://example.com/graphql
 * ```
 */
const graphqlUrl: string = import.meta.env.VITE_GRAPHQL_URL as string;

const errorLink = onError(({ networkError, operation, forward }) => {
  if (
    networkError &&
    'statusCode' in networkError &&
    networkError.statusCode === 401
  ) {
    return fromPromise(refreshToken()).flatMap((token) => {
      if (!token) return forward(operation);

      operation.setContext(({ headers = {} }) => ({
        headers: {
          ...headers,
          Authorization: `Bearer ${token}`,
        },
      }));

      return forward(operation);
    });
  }
});
const authLink = setContext(
  //@ts-expect-error MediaNigth
  (
    _: Record<string, unknown>,
    context: { headers?: HttpOptions['headers'] },
  ) => {
    const token = authStore.getAccessToken();

    return {
      headers: {
        ...context.headers,
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    };
  },
);

/**
 * A preconfigured Apollo Client instance for interacting with a GraphQL API.
 *
 * It uses the `graphqlUrl` from environment variables and an in-memory cache.
 */
const graphClient = new ApolloClient({
  link: errorLink.concat(authLink).concat(new HttpLink({ uri: graphqlUrl })),
  cache: new InMemoryCache(),
});

export default graphClient;
export { graphqlUrl };
