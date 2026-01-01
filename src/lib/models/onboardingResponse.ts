export interface ValidateUserInviteResponse {
  provider: Provider;
  api_token: string;
  secret_url: string;
}

export interface Provider {
  first_name: string;
  last_name: string;
  role: string;
  bio: string;
  email: string;
}

export interface ParsedValidateUserInviteResponse {
  provider: ParsedProvider;
  apiToken: string;
  secretUrl: string;
}

export interface ParsedProvider {
  firstName: string;
  lastName: string;
  role: string;
  bio: string;
  email: string;
}
