'use client';

import Logger from '@/lib/logger';
import { fetchAuthSession } from 'aws-amplify/auth';
import { ReadonlyURLSearchParams } from 'next/navigation';
import { getQueryParams } from './helpers';

const logger = Logger.createLogger('LoginPage');

export interface UserProps {
  email?: string;
  fullName?: string;
  picture?: string;
  username?: string;
  groups?: string[];
  id?: string;
  pid?: number;
  cognitoId?: string;
  pId?: string;
}

export interface SessionProps {
  redirect?: any;
  user?: UserProps;
  accessToken?: string;
}

export const getUserSession = async (
  path?: string,
  search?: ReadonlyURLSearchParams,
): Promise<SessionProps> => {
  let authProps: UserProps = {};
  const logger = Logger.createLogger('Token');

  const getInitialUrl = () => {
    const queryParams = getQueryParams(search);
    if (path?.includes('user-onboarding')) {
      return `${path}${queryParams}`;
    }
    if (path?.includes('forgot-password')) {
      return `${path}${queryParams}`;
    }
    if (path?.includes('reset-password')) {
      return `${path}${queryParams}`;
    }
    return '/en/login';
  };

  try {
    const session = await fetchAuthSession();
    const { accessToken, idToken } = session.tokens ?? {};
    if (!accessToken) {
      return {
        redirect: {
          destination: getInitialUrl(),
          permanent: false,
        },
      };
    }
    if (idToken) {
      const groups = idToken?.payload?.['cognito:groups'] as string[];
      const username = idToken?.payload?.['preferred_username'] as string;
      const email = idToken?.payload?.email as string;
      const userId = idToken?.payload?.['cognito:username'] as string;
      const providerId = Number(idToken?.payload?.['custom:pid']);
      const cognitoId = idToken?.payload?.sub as string;
      const pId = idToken?.payload?.['custom:pid'] as string;

      authProps = {
        email: email as string,
        fullName: `${idToken.payload.given_name} ${idToken.payload.family_name}`,
        id: userId,
        pid: providerId,
        picture: idToken?.payload.picture as string,
        username: username,
        groups: groups,
        cognitoId: cognitoId,
        pId,
      };
    }
    return { user: authProps, accessToken: accessToken.toString() };
  } catch (error) {
    logger.error(error);
    return {
      redirect: {
        destination: '/en/login',
        permanent: false,
      },
    };
  }
};
