import { gql } from '@apollo/client';

export const validateProviderCodeMutation = gql`
  mutation ValidateProviderCode($code: String!) {
    validateProviderCode(code: $code) {
      provider {
        first_name
        last_name
        role
        bio
        email
      }
      api_token
      secret_url
    }
  }
`;

export const forgotProviderPasswordMutation = gql`
  mutation ForgotProviderPassword($email: String!) {
    forgotProviderPassword(email: $email) {
      status_code
      status_type
      info
      success
    }
  }
`;

export const resetProviderPasswordMutation = gql`
  mutation ResetProviderPassword(
    $code: String!
    $api_token: String!
    $password: String!
  ) {
    resetProviderPassword(
      code: $code
      api_token: $api_token
      password: $password
    ) {
      status_code
      status_type
      info
      success
    }
  }
`;
