import {
  ParsedValidateUserInviteResponse,
  ValidateUserInviteResponse,
} from '@/lib/models/onboardingResponse';

export const getValidateUserCodeParser = (
  data: ValidateUserInviteResponse,
): ParsedValidateUserInviteResponse => {
  const { api_token, provider, secret_url } = data || {};
  const { first_name, last_name, role, bio, email } = provider || {};

  return {
    provider: { firstName: first_name, lastName: last_name, role, bio, email },
    apiToken: api_token,
    secretUrl: secret_url,
  };
};
