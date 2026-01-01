import { gql } from '@apollo/client';

export const validateProviderInvitationMutation = gql`
  mutation ValidateProviderInvitation($invite_code: String!) {
    validateProviderInvitation(invite_code: $invite_code) {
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

export const updateProviderMutation = gql`
  mutation UpdateProvider(
    $invite_code: String!
    $api_token: String!
    $input: ProviderDataInput!
  ) {
    updateProvider(
      invite_code: $invite_code
      api_token: $api_token
      input: $input
    ) {
      provider_id
    }
  }
`;

export const getS3SignedProfileUrlQuery = gql`
  query GetSignedProfileUrl(
    $invite_code: String!
    $api_token: String!
    $filename: String!
  ) {
    getSignedProfileUrl(
      invite_code: $invite_code
      api_token: $api_token
      filename: $filename
    ) {
      signed_url
      key
    }
  }
`;

export const setProviderPasswordMutation = gql`
  mutation SetProviderPassword(
    $invite_code: String!
    $api_token: String!
    $username: String!
    $password: String!
  ) {
    setProviderPassword(
      invite_code: $invite_code
      api_token: $api_token
      username: $username
      password: $password
    ) {
      status_code
      status_type
      info
      success
    }
  }
`;
