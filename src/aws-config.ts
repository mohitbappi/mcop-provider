import { ResourcesConfig } from 'aws-amplify';

export const AWS_CONFIG = {
  Auth: {
    Cognito: {
      userPoolClientId: process.env.NEXT_PUBLIC_USER_POOL_CLIENT_ID,
      identityPoolId: process.env.NEXT_PUBLIC_IDENTITY_POOL_ID,
      userPoolId: process.env.NEXT_PUBLIC_USER_POOL_ID,
      loginWith: {
        oauth: {
          domain: process.env.NEXT_PUBLIC_DOMAIN,
          scopes: ['email', 'profile', 'openid'],
          redirectSignIn: [process.env.NEXT_PUBLIC_REDIRECT_SIGN_IN],
          redirectSignOut: [process.env.NEXT_PUBLIC_REDIRECT_SIGN_OUT],
          responseType: 'code',
        },
      },
    },
  },
  API: {
    GraphQL: {
      endpoint: process.env.NEXT_PUBLIC_CHAT_API_URL,
      region: process.env.NEXT_PUBLIC_APPSYNC_REGION,
      defaultAuthMode: 'userPool',
    },
  },
  Storage: {
    S3: {
      bucket: process.env.NEXT_PUBLIC_ADMIN_S3_BUCKET,
      region: process.env.NEXT_PUBLIC_S3_REGION,
    },
  },
} as ResourcesConfig;
