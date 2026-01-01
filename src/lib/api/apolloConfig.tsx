import {
  ApolloClient,
  createHttpLink,
  DefaultOptions,
  from,
  InMemoryCache,
  split,
} from '@apollo/client';
import { onError } from '@apollo/client/link/error';
import { setToastConfig } from '../redux/globalSlice/globalSlice';
import { setContext } from '@apollo/client/link/context';
import { store } from '@/lib/redux/store';
import { getUserSession } from '@/utils/getUserSession';
import { ToastType } from '@/utils/enums';
import { getMainDefinition } from '@apollo/client/utilities';
import { GraphQLWsLink } from '@apollo/client/link/subscriptions';
import { createClient } from 'graphql-ws';
import { SERVER_ERROR_CODES } from '@/utils/constants';

const defaultOptions: DefaultOptions = {
  watchQuery: {
    fetchPolicy: 'network-only',
  },
  query: {
    fetchPolicy: 'network-only',
  },
  mutate: {
    fetchPolicy: 'network-only',
  },
};

const authLink = setContext(async (_, { headers }) => {
  const sessionProps = await getUserSession();
  if (sessionProps.accessToken) {
    return {
      headers: {
        ...headers,
        Authorization: `Bearer ${sessionProps.accessToken}`,
      },
    };
  }
  return { headers };
});

const apiKeyAuth = setContext(async (_, { headers }) => {
  const res = await fetch('/api/getConfig');
  const resData = await res.json();

  if (resData) {
    return {
      headers: {
        ...headers,
        'x-api-key': resData?.apiKey ?? '',
      },
    };
  }

  return headers;
});

const httpAdminLink = createHttpLink({
  uri: process.env.NEXT_PUBLIC_ADMIN_API_URL,
});

const httpProviderLink = createHttpLink({
  uri: process.env.NEXT_PUBLIC_PROVIDER_API_URL,
});

const httpEducationLink = createHttpLink({
  uri: process.env.NEXT_PUBLIC_EDUCATION_API_URL,
});

const httpTreatmentLink = createHttpLink({
  uri: process.env.NEXT_PUBLIC_TREATMENT_API_URL,
});

const httpPatientLink = createHttpLink({
  uri: process.env.NEXT_PUBLIC_PATIENT_API_URL,
});

const httpChatLink = createHttpLink({
  uri: process.env.NEXT_PUBLIC_CHAT_API_URL,
});

const httpNotificationLink = createHttpLink({
  uri: process.env.NEXT_PUBLIC_NOTIFICATION_API_URL,
});

const httpOpenLink = createHttpLink({
  uri: process.env.NEXT_PUBLIC_OPEN_API_URL,
});

const wsChatLink = new GraphQLWsLink(
  createClient({
    url: process.env.NEXT_PUBLIC_CHAT_STREAM_URL ?? '',
    connectionParams: async () => {
      const sessionProps = await getUserSession();
      return {
        headers: {
          Authorization: sessionProps.accessToken
            ? `Bearer ${sessionProps.accessToken}`
            : '',
        },
      };
    },
    lazy: true,
    on: {
      connecting: () => console.log('connecting==='),
      closed: () => console.log('closed==='),
      connected: () => console.log('connected==='),
      error: () => console.log('error==='),
    },
  }),
);

const splitChatLink = split(
  ({ query }) => {
    const definition = getMainDefinition(query);
    return (
      definition.kind === 'OperationDefinition' &&
      definition.operation === 'subscription'
    );
  },
  wsChatLink,
  authLink.concat(httpChatLink),
);

const errorLink = onError(
  ({ graphQLErrors, networkError, operation, forward }) => {
    if (graphQLErrors) {
      for (let error of graphQLErrors) {
        const err = error as any;

        if (!SERVER_ERROR_CODES.includes(err?.errorType)) {
          switch (err?.extensions?.code) {
            case 'UNAUTHENTICATED':
              store.dispatch(
                setToastConfig({
                  show: true,
                  message: 'Session expired',
                  toastType: ToastType.error,
                  callBack: () => {
                    // Will use logout reducer
                  },
                }),
              );
              break;
            default: {
              if (
                err.message === 'Please authenticate' ||
                err.message.includes('401')
              ) {
                store.dispatch(
                  setToastConfig({
                    show: true,
                    toastType: ToastType.error,
                    message: 'Session expired',
                    callBack: () => {
                      // Will use logout reducer
                    },
                  }),
                );
              } else {
                store.dispatch(
                  setToastConfig({
                    show: true,
                    toastType: ToastType.error,
                    message: err?.message ?? 'Something went wrong!',
                    callBack: () => {
                      // Will use logout reducer
                    },
                  }),
                );
              }
            }
          }
        }
      }
    }
    if (networkError) {
      console.log('Network error', networkError);
    }
    return forward(operation);
  },
);

const authHttpAdminLink = authLink.concat(httpAdminLink);
const authHttpProviderLink = authLink.concat(httpProviderLink);
const authHttpEducationLink = authLink.concat(httpEducationLink);
const authHttpTreatmentLink = authLink.concat(httpTreatmentLink);
const authHttpNotificationLink = authLink.concat(httpNotificationLink);
const authPatientHttpLink = authLink.concat(httpPatientLink);
const authHttpOpenLink = apiKeyAuth.concat(httpOpenLink);

export const adminClient = new ApolloClient({
  link: from([errorLink, authHttpAdminLink]),
  cache: new InMemoryCache(),
  defaultOptions,
});

export const providerClient = new ApolloClient({
  link: from([errorLink, authHttpProviderLink]),
  cache: new InMemoryCache(),
  defaultOptions,
});

export const educationClient = new ApolloClient({
  link: from([errorLink, authHttpEducationLink]),
  cache: new InMemoryCache(),
  defaultOptions,
});

export const treatmentClient = new ApolloClient({
  link: from([errorLink, authHttpTreatmentLink]),
  cache: new InMemoryCache(),
  defaultOptions,
});

export const notificationClient = new ApolloClient({
  link: from([errorLink, authHttpNotificationLink]),
  cache: new InMemoryCache(),
  defaultOptions,
});

export const client = new ApolloClient({
  link: from([errorLink, authPatientHttpLink]),
  cache: new InMemoryCache(),
  defaultOptions,
});

export const chatClient = new ApolloClient({
  link: from([errorLink, splitChatLink]),
  cache: new InMemoryCache(),
  defaultOptions,
});

export const openClient = new ApolloClient({
  link: from([errorLink, authHttpOpenLink]),
  cache: new InMemoryCache(),
  defaultOptions,
});
