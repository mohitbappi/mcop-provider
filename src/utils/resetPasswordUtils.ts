import { openClient } from '@/lib/api/apolloConfig';
import {
  forgotProviderPasswordMutation,
  resetProviderPasswordMutation,
  validateProviderCodeMutation,
} from '@/lib/api/graphqlQueries/resetPasswordGql';
import { getValidateUserCodeParser } from '@/lib/redux/onboardingSlice/parser';
import { encryptPassword } from './helpers';

export const validateUserCode = async (code: string) => {
  try {
    const res = await openClient.mutate({
      mutation: validateProviderCodeMutation,
      variables: {
        code: code,
      },
      fetchPolicy: 'network-only',
    });

    if (res.data) {
      const { apiToken, provider, secretUrl } = getValidateUserCodeParser(
        res.data?.validateProviderCode,
      );

      return {
        apiToken,
        firstName: provider.firstName,
        lastName: provider.lastName,
        role: provider.role,
        code: code,
        secretUrl,
        bio: provider.bio,
        email: provider.email,
      };
    } else {
      return {
        apiToken: '',
        firstName: '',
        lastName: '',
        role: '',
        code: '',
        secretUrl: '',
        bio: '',
        email: '',
      };
    }
  } catch (error) {
    throw error;
  }
};

export const forgotProviderPassword = async (email: string) => {
  try {
    const res = await openClient.mutate({
      mutation: forgotProviderPasswordMutation,
      variables: {
        email: email,
      },
      fetchPolicy: 'network-only',
    });

    return res.data?.forgotProviderPassword;
  } catch (error) {
    throw error;
  }
};

export const resetProviderPassword = async (
  code: string,
  apiToken: string,
  secretUrl: string,
  password: string,
) => {
  try {
    const response = await fetch(decodeURIComponent(secretUrl));
    const secretKey = await response.text();
    const encryptedPassword = encryptPassword(password, secretKey);
    const res = await openClient.mutate({
      mutation: resetProviderPasswordMutation,
      variables: {
        code: code,
        api_token: apiToken,
        password: encryptedPassword,
      },
      fetchPolicy: 'network-only',
    });

    return res.data?.resetProviderPassword;
  } catch (error) {
    throw error;
  }
};
